(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.EVOLUX_CAD_RECOGNITION = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const SCHEMA_VERSION = "2.0.0";
  const RULESET_VERSION = "evx-cad-2.0.0";
  const SUPPORTED_KINDS = ["CAGE", "TP", "TDA", "TDX", "DB", "HARNESS", "ESTIMATOR"];
  const HARNESS_CATALOG = Object.freeze([
    { id:"A-1", cage:"30x30", lamps:[{ color:"ROJO", positionM:8 },{ color:"NEGRO", positionM:22 }] },
    { id:"A-2", cage:"30x30", lamps:[{ color:"NEGRO", positionM:15 }] },
    { id:"B-1", cage:"40x40", lamps:[{ color:"AMARILLO", positionM:12 },{ color:"NEGRO", positionM:28 }] },
    { id:"B-2", cage:"40x40", lamps:[{ color:"NEGRO", positionM:20 }] },
    { id:"B-3", cage:"40x40", lamps:[{ color:"AMARILLO", positionM:10 },{ color:"ROJO", positionM:20 },{ color:"NEGRO", positionM:30 }] },
    { id:"B-4", cage:"40x40", lamps:[{ color:"ROJO", positionM:13 },{ color:"NEGRO", positionM:27 }] },
    { id:"C-1", cage:"50x50", lamps:[{ color:"AZUL", positionM:12.5 },{ color:"AMARILLO", positionM:25 },{ color:"ROJO", positionM:37.5 }] },
    { id:"C-2", cage:"50x50", lamps:[{ color:"AMARILLO", positionM:16.5 },{ color:"ROJO", positionM:33.5 }] }
  ]);
  const RULES = {
    CAGE:{ blocks:[/^EVX[_-]?JAULA/i,/^CAGE[_-]/i],layers:[/EVX[_-]?JAUL/i,/^JAULAS?$/i],text:[/\bJAULA\s*\d+/i] },
    TP:{ blocks:[/^EVX[_-]?TP(?:_|$)/i,/^TP(?:_|$)/i],layers:[/EVX[_-]?TP/i,/^TP$/i],text:[/\bTP\s*(?:-|:)??\s*\d*/i] },
    TDA:{ blocks:[/^EVX[_-]?TDA/i,/^TDA(?:_|$)/i],layers:[/EVX[_-]?TDA/i,/^TDA$/i],text:[/\bTDA\s*(?:JX[24])?/i] },
    TDX:{ blocks:[/^EVX[_-]?TDX/i,/^TD[_-]?AX/i,/^TDX(?:_|$)/i],layers:[/EVX[_-]?TDX/i,/^TDX$/i],text:[/\b(?:TDX|TD\s*AX\d(?:\.\d)?)\b/i] },
    DB:{ blocks:[/^EVX[_-]?(?:DB|DRIVERBOX|CAJA[_-]?DRIVERS)/i,/^DB(?:_|$)/i],layers:[/EVX[_-]?(?:DB|DRIVERBOX|CAJAS?[_-]?DRIVERS)/i,/^(?:DRIVERBOX|CAJAS?[_-]?DRIVERS)$/i],text:[/\b(?:DB|DRIVERBOX|CAJA\s+DE\s+DRIVERS)\s*(?:-|:)??\s*\d*/i] },
    HARNESS:{ blocks:[/^EVX[_-]?ARNE?S/i,/^ARNE?S[_-]/i],layers:[/EVX[_-]?ARNE?S/i,/^ARNESES$/i],text:[/\bARNE?S\s*[ABC][-_]?\d/i] },
    ESTIMATOR:{ blocks:[/^EVX[_-]?(?:ESTIMADOR|ENCHUFE[_-]?ESTIMADOR)/i],layers:[/EVX[_-]?ESTIMADOR/i],text:[/\bENCHUFE\s+ESTIMADOR\b/i] }
  };
  const CONNECTION_LAYERS = [
    { pattern:/EVX[_-]?CON[_-]?TP[_-]?TDX/i, relation:"ALIMENTACION", allowedPresses:["NW36","NW23"] },
    { pattern:/EVX[_-]?CON[_-]?TDX[_-]?TDX/i, relation:"PASO", allowedPresses:["NW36","NW23"] },
    { pattern:/EVX[_-]?CON[_-]?(?:TDX[_-]?TDA|TDA[_-]?TDX)/i, relation:"DERIVACION", allowedPresses:["NW36","NW17"] },
    { pattern:/EVX[_-]?CON[_-]?(?:TDX[_-]?DB|DB[_-]?TDX)/i, relation:"DRIVERBOX", allowedPresses:["NW17"] },
    { pattern:/EVX[_-]?CON[_-]?(?:DB[_-]?(?:AS|ARNES)|(?:AS|ARNES)[_-]?DB)/i, relation:"DB_AS", allowedPresses:[] },
    { pattern:/EVX[_-]?CON[_-]?(?:TDX[_-]?ESTIMADOR|ESTIMADOR[_-]?TDX)/i, relation:"ESTIMADOR", allowedPresses:["NW12"] }
  ];

  function norm(value){return String(value==null?"":value).trim().toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
  function finite(value,fallback=0){const parsed=Number(value);return Number.isFinite(parsed)?parsed:fallback;}
  function entityText(entity){return norm([entity.text,entity.label,entity.attributes?.LABEL,entity.attributes?.TAG].filter(Boolean).join(" "));}
  function declaredKind(entity){
    const raw=norm(entity.attributes?.TIPO_COMPONENTE||entity.attributes?.EVX_TYPE||entity.attributes?.TYPE||entity.attributes?.COMPONENT_TYPE);
    if(["JAULA","CAGE"].includes(raw))return "CAGE";
    if(["CAJA DE DRIVERS","CAJA_DRIVERS","DRIVERBOX"].includes(raw))return "DB";
    if(["ARNES","ARNÉS","HARNESS"].map(norm).includes(raw))return "HARNESS";
    if(["ENCHUFE ESTIMADOR","ESTIMADOR"].includes(raw))return "ESTIMATOR";
    return SUPPORTED_KINDS.includes(raw)?raw:null;
  }
  function positionOf(entity){
    if(entity.position&&Number.isFinite(Number(entity.position.x))&&Number.isFinite(Number(entity.position.y)))return{x:finite(entity.position.x),y:finite(entity.position.y)};
    const bbox=entity.bbox;
    if(bbox&&[bbox.minX,bbox.minY,bbox.maxX,bbox.maxY].every(Number.isFinite))return{x:(bbox.minX+bbox.maxX)/2,y:(bbox.minY+bbox.maxY)/2};
    return{x:finite(entity.position?.x??entity.x),y:finite(entity.position?.y??entity.y)};
  }
  function classifyEntity(entity){
    const layer=norm(entity.layer),block=norm(entity.blockName||entity.name),text=entityText(entity),declared=declaredKind(entity),scores={},evidence={};
    SUPPORTED_KINDS.forEach(kind=>{let score=0,found=[];const blockMatches=RULES[kind].blocks.some(p=>p.test(block)),masterBlock=blockMatches&&/^EVX[_-]/.test(block);if(declared===kind){score+=0.62;found.push(`ATRIBUTO TIPO=${kind}`);}if(blockMatches){score+=masterBlock?0.82:0.24;found.push(`${masterBlock?'BLOQUE MAESTRO':'BLOQUE'} ${block}`);}if(RULES[kind].layers.some(p=>p.test(layer))){score+=0.18;found.push(`CAPA ${layer}`);}if(RULES[kind].text.some(p=>p.test(text))){score+=0.10;found.push(`TEXTO ${text.slice(0,48)}`);}scores[kind]=Math.min(1,score);evidence[kind]=found;});
    const kind=SUPPORTED_KINDS.reduce((best,current)=>scores[current]>scores[best]?current:best,SUPPORTED_KINDS[0]);
    return{kind,confidence:Number(scores[kind].toFixed(2)),evidence:evidence[kind]};
  }
  function harnessTypeOf(entity){
    const attrs=entity.attributes||{},raw=norm(attrs.TIPO_ARNES||attrs.HARNESS_TYPE||attrs.MODELO||entity.blockName||entity.name),match=raw.match(/(?:^|[_\s-])([ABC])[_-]?(\d)(?:$|[_\s-])/);
    return match?`${match[1]}-${match[2]}`:"";
  }
  function identityOf(entity){const attrs=entity.attributes||{};return{evxId:norm(attrs.EVX_ID||attrs.ITEM_ID||attrs.SAP_ID),serial:norm(attrs.NUMERO_SERIE||attrs.SERIAL||attrs.SERIAL_NUMBER||attrs.SN),model:norm(attrs.MODELO||attrs.MODEL),cageId:norm(attrs.ID_JAULA||attrs.CAGE_ID||attrs.JAULA_ID),tag:norm(attrs.ETIQUETA_ACTIVO||attrs.TAG||attrs.ASSET_TAG),harnessType:harnessTypeOf(entity),harnessId:norm(attrs.ID_ARNES||attrs.HARNESS_ID)};}
  function cageSideOf(candidate,fallback=40){const match=norm(`${candidate?.blockName||''} ${candidate?.identity?.model||''}`).match(/(30|40|50)\s*[X_]\s*\1/);return match?Number(match[1]):fallback;}
  function associateHarnessesToCages(candidates){const cages=candidates.filter(candidate=>candidate.kind==='CAGE');if(!cages.length)return candidates;candidates.filter(candidate=>candidate.kind==='HARNESS'&&!candidate.identity.cageId).forEach(harness=>{const containing=cages.filter(cage=>{const side=cageSideOf(cage),x=harness.position.x-cage.position.x,y=harness.position.y-cage.position.y;return x>=-1e-6&&x<=side+1e-6&&y>=-1e-6&&y<=side+1e-6;}),ranked=(containing.length?containing:cages).map(cage=>{const side=cageSideOf(cage),center={x:cage.position.x+side/2,y:cage.position.y+side/2};return{cage,distance:distance(harness.position,center)};}).sort((a,b)=>a.distance-b.distance),match=ranked[0]?.cage;if(match?.identity.cageId){harness.identity.cageId=match.identity.cageId;harness.evidence.push(`${containing.length?'SUPERPOSICIÓN':'PROXIMIDAD'} CON JAULA ${match.identity.cageId}`);harness.cageAssociation={source:containing.length?'GEOMETRY_CONTAINMENT':'NEAREST_CAGE',cageCandidateId:match.id};}});return candidates;}
  function validateManifest(manifest){const errors=[];if(!manifest||typeof manifest!=="object")errors.push("EL MANIFIESTO CAD DEBE SER UN OBJETO JSON.");if(!Array.isArray(manifest?.entities))errors.push("EL MANIFIESTO CAD DEBE INCLUIR UN ARREGLO DE ENTIDADES.");if(manifest?.document?.units&&!['MM','CM','M'].includes(norm(manifest.document.units)))errors.push("UNIDAD NO SOPORTADA; USE MM, CM O M.");return{valid:!errors.length,errors};}
  function pointsOf(entity){if(Array.isArray(entity.points)&&entity.points.length>=2)return entity.points.map(p=>({x:finite(p.x),y:finite(p.y)}));if(entity.start&&entity.end)return[{x:finite(entity.start.x),y:finite(entity.start.y)},{x:finite(entity.end.x),y:finite(entity.end.y)}];return[];}
  function boundsFromEntities(entities){
    let minX=0,minY=0,maxX=1,maxY=1,initialized=false;
    const include=value=>{const x=finite(value?.x,NaN),y=finite(value?.y,NaN);if(!Number.isFinite(x)||!Number.isFinite(y))return;if(!initialized){minX=maxX=x;minY=maxY=y;initialized=true;return;}if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;};
    for(const entity of entities||[]){const route=pointsOf(entity);if(route.length){for(const point of route)include(point);continue;}if(entity.bbox){include({x:entity.bbox.minX,y:entity.bbox.minY});include({x:entity.bbox.maxX,y:entity.bbox.maxY});continue;}include(positionOf(entity));}
    return{minX,minY,maxX,maxY};
  }
  function connectionRule(entity){const layer=norm(entity.layer),declared=norm(entity.attributes?.TIPO_CONEXION||entity.relation);return CONNECTION_LAYERS.find(rule=>rule.pattern.test(layer)||declared===rule.relation)||null;}
  function inferredConnectionRule(kindA,kindB){
    const pair=[kindA,kindB].sort().join('-');
    return ({
      'TDX-TP':{relation:'ALIMENTACION',allowedPresses:['NW36','NW23']},
      'TDX-TDX':{relation:'PASO',allowedPresses:['NW36','NW23']},
      'TDA-TDX':{relation:'DERIVACION',allowedPresses:['NW36','NW17']},
      'DB-TDX':{relation:'DRIVERBOX',allowedPresses:['NW17']},
      'DB-HARNESS':{relation:'DB_AS',allowedPresses:[]},
      'ESTIMATOR-TDX':{relation:'ESTIMADOR',allowedPresses:['NW12']}
    })[pair]||null;
  }
  function distance(a,b){return Math.hypot(finite(a.x)-finite(b.x),finite(a.y)-finite(b.y));}
  function recognize(manifest){
    const validation=validateManifest(manifest);if(!validation.valid)throw new Error(validation.errors.join(" "));
    const entities=manifest.entities,bounds=manifest.document?.bounds||boundsFromEntities(entities);
    const componentEntities=entities.filter(entity=>!['LINE','LWPOLYLINE','POLYLINE'].includes(norm(entity.type)));
    const candidates=associateHarnessesToCages(componentEntities.map((entity,index)=>{const classification=classifyEntity(entity);if(classification.confidence<0.18)return null;const identity=identityOf(entity),harness=classification.kind==='HARNESS'?HARNESS_CATALOG.find(item=>item.id===identity.harnessType):null;return{id:`cad-candidate-${index+1}`,sourceEntityId:String(entity.handle||entity.externalId||entity.id||index+1),sourceType:norm(entity.type||"UNKNOWN"),kind:classification.kind,confidence:classification.confidence,evidence:classification.evidence,identity,position:positionOf(entity),bbox:entity.bbox||null,rotation:finite(entity.rotation),layer:norm(entity.layer),blockName:norm(entity.blockName||entity.name),derivedLamps:harness?harness.lamps.map((lamp,lampIndex)=>({...lamp,index:lampIndex+1})):[],status:"PENDING"};}).filter(Boolean));
    const diagonal=Math.hypot(bounds.maxX-bounds.minX,bounds.maxY-bounds.minY),tolerance=Math.max(diagonal*0.035,0.01);
    const connectionCandidates=entities.filter(entity=>['LINE','LWPOLYLINE','POLYLINE'].includes(norm(entity.type))).map((entity,index)=>{const route=pointsOf(entity);if(route.length<2)return null;const nearest=point=>[...candidates].map(candidate=>({candidate,distance:distance(point,candidate.position)})).sort((a,b)=>a.distance-b.distance)[0],start=nearest(route[0]),end=nearest(route[route.length-1]);if(!start||!end||start.candidate.id===end.candidate.id)return null;const declaredRule=connectionRule(entity),rule=declaredRule||inferredConnectionRule(start.candidate.kind,end.candidate.kind);if(!rule)return null;const maxDistance=Math.max(start.distance,end.distance),inferred=!declaredRule;if(inferred&&maxDistance>tolerance)return null;const confidence=Math.max(0,Math.min(1,(declaredRule?1:.88)-(maxDistance/tolerance)*.35));return{id:`cad-connection-${index+1}`,sourceEntityId:String(entity.handle||entity.externalId||entity.id||`CON-${index+1}`),layer:norm(entity.layer),relation:rule.relation,allowedPresses:[...rule.allowedPresses],route,sourceCandidateId:start.candidate.id,targetCandidateId:end.candidate.id,endpointDistance:{source:start.distance,target:end.distance},confidence:Number(confidence.toFixed(2)),status:maxDistance<=tolerance?'PENDING':'REVIEW',evidence:[inferred?'RELACIÓN INFERIDA POR FAMILIAS':`CAPA ${norm(entity.layer)}`,`EXTREMOS A ${start.distance.toFixed(2)} / ${end.distance.toFixed(2)}`]};}).filter(Boolean);
    return{schemaVersion:SCHEMA_VERSION,rulesetVersion:RULESET_VERSION,document:{...(manifest.document||{}),bounds},candidates,connectionCandidates,metrics:{entities:entities.length,candidates:candidates.length,connections:connectionCandidates.length,highConfidence:candidates.filter(c=>c.confidence>=0.8).length,reviewRequired:candidates.filter(c=>c.confidence<0.8).length+connectionCandidates.filter(c=>c.status==='REVIEW').length}};
  }
  function inventoryScore(candidate,item){if(!item||candidate.kind==='CAGE'||norm(item.kind)!==candidate.kind)return{score:0,evidence:[]};const identity=item.identity||{},meta=item.meta||{};let score=0,evidence=[];if(candidate.identity.serial&&candidate.identity.serial===norm(identity.serial)){score+=.7;evidence.push('SERIAL');}const itemEvxId=norm(meta.itemId||meta.idEvx||meta.id);if(candidate.identity.evxId&&candidate.identity.evxId===itemEvxId){score+=.5;evidence.push('EVX_ID');}const haystack=norm(`${identity.type||''} ${identity.info||''} ${item.label||''}`);if(candidate.identity.model&&haystack.includes(candidate.identity.model)){score+=.3;evidence.push('MODELO');}if(candidate.identity.harnessType&&haystack.includes(candidate.identity.harnessType)){score+=.5;evidence.push('TIPO_ARNES');}if(candidate.identity.tag&&candidate.identity.tag===norm(meta.assetTag)){score+=.5;evidence.push('TAG');}return{score:Math.min(1,score),evidence};}
  function reconcile(candidates,inventory){const used=new Set();return candidates.map(candidate=>{if(candidate.kind==='CAGE')return{...candidate,match:null,matchConfidence:0};const ranked=inventory.map(item=>({item,...inventoryScore(candidate,item)})).filter(entry=>entry.score>0&&!used.has(entry.item.key)).sort((a,b)=>b.score-a.score),best=ranked[0];if(!best)return{...candidate,match:null,matchConfidence:0};used.add(best.item.key);return{...candidate,match:{key:best.item.key,label:best.item.label,evidence:best.evidence},matchConfidence:best.score};});}
  function projectPoint(position,sourceBounds,targetBounds,invertY=true){const sw=Math.max(1e-9,finite(sourceBounds.maxX)-finite(sourceBounds.minX)),sh=Math.max(1e-9,finite(sourceBounds.maxY)-finite(sourceBounds.minY)),rx=(finite(position.x)-finite(sourceBounds.minX))/sw,ry=(finite(position.y)-finite(sourceBounds.minY))/sh;return{x:targetBounds.minX+Math.max(0,Math.min(1,rx))*(targetBounds.maxX-targetBounds.minX),y:targetBounds.minY+(invertY?1-Math.max(0,Math.min(1,ry)):Math.max(0,Math.min(1,ry)))*(targetBounds.maxY-targetBounds.minY)};}
  function fitAxis(pairs,sourceAxis,targetAxis){const values=pairs.map(pair=>({source:finite(pair.source?.[sourceAxis]),target:finite(pair.target?.[targetAxis])})),sourceMean=values.reduce((sum,item)=>sum+item.source,0)/Math.max(1,values.length),targetMean=values.reduce((sum,item)=>sum+item.target,0)/Math.max(1,values.length),variance=values.reduce((sum,item)=>sum+(item.source-sourceMean)**2,0);if(variance<1e-9)return null;const slope=values.reduce((sum,item)=>sum+(item.source-sourceMean)*(item.target-targetMean),0)/variance;return{slope,intercept:targetMean-slope*sourceMean};}
  function fitAnchoredProjection(pairs,fallbackScale=1){
    const valid=(pairs||[]).filter(pair=>Number.isFinite(Number(pair.source?.x))&&Number.isFinite(Number(pair.source?.y))&&Number.isFinite(Number(pair.target?.x))&&Number.isFinite(Number(pair.target?.y)));
    if(!valid.length)return null;
    const xFit=fitAxis(valid,'x','x'),yFit=fitAxis(valid,'y','y'),physicalScale=Math.max(1e-9,Math.abs(finite(fallbackScale)||1));
    const usable=(slope,reference=physicalScale)=>Number.isFinite(slope)&&Math.abs(slope)>Math.max(1e-9,Math.abs(reference)*.08);
    const fittedX=usable(xFit?.slope)?xFit.slope:null,fittedY=usable(yFit?.slope)?yFit.slope:null;
    const sx=fittedX!=null&&fittedX>0?fittedX:physicalScale;
    const sy=fittedY!=null&&fittedY<0?fittedY:-physicalScale;
    const tx=valid.reduce((sum,pair)=>sum+(finite(pair.target.x)-sx*finite(pair.source.x)),0)/valid.length;
    const ty=valid.reduce((sum,pair)=>sum+(finite(pair.target.y)-sy*finite(pair.source.y)),0)/valid.length;
    return{sx,sy,tx,ty,anchors:valid.length,method:'CAGE_ANCHORED',axisFallback:{x:fittedX==null,y:fittedY==null}};
  }
  function applyProjection(position,transform){if(!transform)return{x:finite(position?.x),y:finite(position?.y)};return{x:finite(transform.tx)+finite(transform.sx)*finite(position?.x),y:finite(transform.ty)+finite(transform.sy)*finite(position?.y)};}
  function rotatedLocalPoint(position,rotationDeg,localOffset={x:0,y:0}){const angle=finite(rotationDeg)*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle),ox=finite(localOffset.x),oy=finite(localOffset.y);return{x:finite(position?.x)+cos*ox-sin*oy,y:finite(position?.y)+sin*ox+cos*oy};}
  function headerKey(value){return norm(value).replace(/[^A-Z0-9]+/g,'_').replace(/^_+|_+$/g,'');}
  function delimiterScore(line,delimiter){let count=0,quoted=false;for(let i=0;i<line.length;i+=1){if(line[i]==='"'){if(quoted&&line[i+1]==='"')i+=1;else quoted=!quoted;}else if(!quoted&&line[i]===delimiter)count+=1;}return count;}
  function parseDelimitedText(text){const clean=String(text||'').replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n'),sample=clean.split('\n').find(line=>line.trim())||'',delimiter=[';',',','\t'].sort((a,b)=>delimiterScore(sample,b)-delimiterScore(sample,a))[0],rows=[];let row=[],field='',quoted=false;for(let i=0;i<=clean.length;i+=1){const char=clean[i]??'\n';if(char==='"'){if(quoted&&clean[i+1]==='"'){field+='"';i+=1;}else quoted=!quoted;}else if(!quoted&&char===delimiter){row.push(field.trim());field='';}else if(!quoted&&char==='\n'){row.push(field.trim());field='';if(row.some(value=>value!==''))rows.push(row);row=[];}else field+=char;}if(!rows.length)return{delimiter,headers:[],rows:[]};const headers=rows.shift().map(headerKey);return{delimiter,headers,rows:rows.map(values=>Object.fromEntries(headers.map((header,index)=>[header,values[index]??''])))};}
  function firstValue(row,aliases){for(const alias of aliases.map(headerKey))if(row[alias]!=null&&String(row[alias]).trim()!=='')return row[alias];return'';}
  function csvNumber(value){const raw=String(value==null?'':value).trim().replace(/\s/g,'').replace(',','.');const parsed=Number(raw);return Number.isFinite(parsed)?parsed:null;}
  function csvPoints(row){const raw=firstValue(row,['VERTICES','POINTS']);if(raw){const points=String(raw).split('|').map(pair=>pair.trim().split(/[ ,]+/)).map(([x,y])=>({x:csvNumber(x),y:csvNumber(y)})).filter(p=>p.x!=null&&p.y!=null);if(points.length>=2)return points;}const sx=csvNumber(firstValue(row,['PUNTO_INICIO_X','START_X'])),sy=csvNumber(firstValue(row,['PUNTO_INICIO_Y','START_Y'])),ex=csvNumber(firstValue(row,['PUNTO_FIN_X','END_X'])),ey=csvNumber(firstValue(row,['PUNTO_FIN_Y','END_Y']));return[sx,sy,ex,ey].every(v=>v!=null)?[{x:sx,y:sy},{x:ex,y:ey}]:[];}
  function manifestFromCsv(text,options={}){const parsed=parseDelimitedText(text);if(!parsed.headers.length)throw new Error('EL CSV NO CONTIENE ENCABEZADOS.');const entities=parsed.rows.map((row,index)=>{const recordType=norm(firstValue(row,['TIPO_REGISTRO','RECORD_TYPE'])||'COMPONENTE'),handle=String(firstValue(row,['IDENTIFICADOR_CAD','HANDLE','ID_ENTIDAD'])||`CSV-${index+1}`),layer=firstValue(row,['CAPA','LAYER'])||'SIN_CAPA';if(['CONEXION','CONEXIÓN','CONNECTION'].map(norm).includes(recordType)){const points=csvPoints(row);if(points.length<2)return null;return{handle,type:'LWPOLYLINE',layer,points,attributes:{TIPO_CONEXION:firstValue(row,['TIPO_CONEXION','CONNECTION_TYPE'])}};}const x=csvNumber(firstValue(row,['POSICION_X','POSITION_X','COORDENADA_X','X'])),y=csvNumber(firstValue(row,['POSICION_Y','POSITION_Y','COORDENADA_Y','Y'])),blockName=firstValue(row,['NOMBRE_BLOQUE','BLOCK_NAME','NOMBRE','NAME']);if(x==null||y==null||(!blockName&&!layer))return null;return{handle,type:'INSERT',layer,blockName,position:{x,y},rotation:csvNumber(firstValue(row,['ROTACION','ROTATION','ANGULO']))||0,attributes:{TIPO_COMPONENTE:firstValue(row,['TIPO_COMPONENTE','EVX_TYPE','TYPE']),EVX_ID:firstValue(row,['EVX_ID','ITEM_ID','SAP_ID']),NUMERO_SERIE:firstValue(row,['NUMERO_SERIE','SERIAL','SERIAL_NUMBER','SN']),MODELO:firstValue(row,['MODELO','MODEL']),ID_JAULA:firstValue(row,['ID_JAULA','CAGE_ID','JAULA_ID']),ID_ARNES:firstValue(row,['ID_ARNES','HARNESS_ID']),TIPO_ARNES:firstValue(row,['TIPO_ARNES','HARNESS_TYPE']),ETIQUETA_ACTIVO:firstValue(row,['ETIQUETA_ACTIVO','ASSET_TAG','TAG']),REVISION:firstValue(row,['REVISION'])}};}).filter(Boolean);if(!entities.length)throw new Error('EL CSV NO CONTIENE COMPONENTES O CONEXIONES VÁLIDAS.');return{schemaVersion:SCHEMA_VERSION,document:{id:options.documentId||`csv-${Date.now().toString(36)}`,fileName:options.fileName||'IMPORTACION_CSV.csv',sourceFormat:'CSV_AUTOCAD',units:norm(options.units||'M')},entities,importSummary:{delimiter:parsed.delimiter,sourceRows:parsed.rows.length,importedRows:entities.length,discardedRows:parsed.rows.length-entities.length,components:entities.filter(e=>e.type==='INSERT').length,connections:entities.filter(e=>e.type!=='INSERT').length}};}
  return{SCHEMA_VERSION,RULESET_VERSION,SUPPORTED_KINDS,HARNESS_CATALOG,CONNECTION_LAYERS,validateManifest,classifyEntity,recognize,reconcile,projectPoint,fitAnchoredProjection,applyProjection,rotatedLocalPoint,parseDelimitedText,manifestFromCsv};
});
