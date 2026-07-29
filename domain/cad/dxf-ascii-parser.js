(function(root){
  "use strict";

  const SCHEMA_VERSION="2.1.0";
  const UNIT_CODES={1:"IN",2:"FT",4:"MM",5:"CM",6:"M"};

  function number(value,fallback=0){const raw=String(value??"").trim();if(raw==="")return fallback;const parsed=Number(raw);return Number.isFinite(parsed)?parsed:fallback;}
  function text(value){return String(value??"").trim();}
  function pairsFromAscii(source){
    const lines=String(source??"").replace(/^\uFEFF/,"").replace(/\r/g,"").split("\n"),pairs=[];
    for(let index=0;index+1<lines.length;index+=2){const code=Number(lines[index].trim());if(!Number.isFinite(code))continue;pairs.push({code,value:lines[index+1]??""});}
    if(!pairs.some(pair=>pair.code===0&&text(pair.value).toUpperCase()==="EOF"))throw new Error("EL ARCHIVO NO PARECE SER UN DXF ASCII COMPLETO.");
    return pairs;
  }
  function recordsFromPairs(pairs){
    const records=[];let current=null;
    pairs.forEach(pair=>{if(pair.code===0){if(current)records.push(current);current={type:text(pair.value).toUpperCase(),pairs:[]};}else if(current)current.pairs.push(pair);});if(current)records.push(current);return records;
  }
  function first(record,code,fallback=""){const pair=record.pairs.find(entry=>entry.code===code);return pair?text(pair.value):fallback;}
  function point(record,xCode=10,yCode=20,zCode=30){return{x:number(first(record,xCode)),y:number(first(record,yCode)),z:number(first(record,zCode))};}
  function lwPolylinePoints(record){
    const points=[];let pending=null;
    record.pairs.forEach(pair=>{if(pair.code===10){if(pending)points.push(pending);pending={x:number(pair.value),y:0,z:number(first(record,38)),bulge:0};}else if(pair.code===20&&pending)pending.y=number(pair.value);else if(pair.code===42&&pending)pending.bulge=number(pair.value);});if(pending)points.push(pending);return points;
  }
  function vertexPoint(record){const value=point(record);value.bulge=number(first(record,42));return value;}
  function primitiveFromRecord(record){
    const common={layer:first(record,8,"0")};
    if(record.type==="LINE")return{...common,type:"LINE",points:[point(record,10,20,30),point(record,11,21,31)]};
    if(record.type==="LWPOLYLINE")return{...common,type:"POLYLINE",points:lwPolylinePoints(record),closed:(number(first(record,70))&1)===1};
    if(record.type==="CIRCLE")return{...common,type:"CIRCLE",center:point(record),radius:Math.abs(number(first(record,40)))};
    if(record.type==="ARC")return{...common,type:"ARC",center:point(record),radius:Math.abs(number(first(record,40))),startAngle:number(first(record,50)),endAngle:number(first(record,51))};
    if(record.type==="TEXT"||record.type==="MTEXT")return{...common,type:"TEXT",position:point(record),value:first(record,1),height:Math.abs(number(first(record,40),1)),rotation:number(first(record,50))};
    return null;
  }
  function transformPoint(source,insert,base={x:0,y:0}){
    const sx=number(insert.scale?.x,1),sy=number(insert.scale?.y,1),angle=number(insert.rotation)*Math.PI/180;
    const lx=(number(source.x)-number(base.x))*sx,ly=(number(source.y)-number(base.y))*sy;
    return{x:number(insert.position?.x)+lx*Math.cos(angle)-ly*Math.sin(angle),y:number(insert.position?.y)+lx*Math.sin(angle)+ly*Math.cos(angle),z:number(insert.position?.z)+(number(source.z)-number(base.z))*number(insert.scale?.z,1)};
  }
  function expandPrimitive(primitive,insert,base){
    const layer=primitive.layer==="0"?insert.layer:primitive.layer,scaleX=Math.abs(number(insert.scale?.x,1)),scaleY=Math.abs(number(insert.scale?.y,1));
    if(primitive.points)return{...primitive,layer,points:primitive.points.map(item=>({...transformPoint(item,insert,base),bulge:number(item.bulge)})),sourceHandle:insert.handle};
    if(primitive.center)return{...primitive,layer,center:transformPoint(primitive.center,insert,base),radius:primitive.radius*(scaleX+scaleY)/2,startAngle:number(primitive.startAngle)+number(insert.rotation),endAngle:number(primitive.endAngle)+number(insert.rotation),sourceHandle:insert.handle};
    if(primitive.position)return{...primitive,layer,position:transformPoint(primitive.position,insert,base),height:primitive.height*scaleY,rotation:number(primitive.rotation)+number(insert.rotation),sourceHandle:insert.handle};
    return null;
  }
  function primitivePoints(primitive){
    if(primitive.points)return primitive.points;
    if(primitive.center&&primitive.radius){const points=[],start=primitive.type==="ARC"?number(primitive.startAngle):0,end=primitive.type==="ARC"?number(primitive.endAngle):360,span=((end-start)+360)%360||360,steps=Math.max(12,Math.ceil(span/15));for(let i=0;i<=steps;i++){const angle=(start+span*i/steps)*Math.PI/180;points.push({x:primitive.center.x+primitive.radius*Math.cos(angle),y:primitive.center.y+primitive.radius*Math.sin(angle)});}return points;}
    return primitive.position?[primitive.position]:[];
  }
  function boundsAccumulator(){return{minX:Infinity,minY:Infinity,maxX:-Infinity,maxY:-Infinity,count:0};}
  function includeBoundsPoint(bounds,value){
    const x=Number(value?.x),y=Number(value?.y);if(!Number.isFinite(x)||!Number.isFinite(y))return bounds;
    if(x<bounds.minX)bounds.minX=x;if(x>bounds.maxX)bounds.maxX=x;if(y<bounds.minY)bounds.minY=y;if(y>bounds.maxY)bounds.maxY=y;bounds.count+=1;return bounds;
  }
  function finalizedBounds(bounds){return bounds.count?{minX:bounds.minX,minY:bounds.minY,maxX:bounds.maxX,maxY:bounds.maxY}:{minX:0,minY:0,maxX:1,maxY:1};}
  function boundsOf(items){
    const bounds=boundsAccumulator();
    for(const item of items||[]){
      if(item.position)includeBoundsPoint(bounds,item.position);
      if(Array.isArray(item.points))for(const pointValue of item.points)includeBoundsPoint(bounds,pointValue);
      if(item.center)for(const pointValue of primitivePoints(item))includeBoundsPoint(bounds,pointValue);
      if(item.bbox){includeBoundsPoint(bounds,{x:item.bbox.minX,y:item.bbox.minY});includeBoundsPoint(bounds,{x:item.bbox.maxX,y:item.bbox.maxY});}
    }
    return finalizedBounds(bounds);
  }
  function headerUnit(pairs){for(let index=0;index<pairs.length-1;index++){if(pairs[index].code===9&&text(pairs[index].value).toUpperCase()==="$INSUNITS")return UNIT_CODES[number(pairs[index+1].value)]||"";}return"";}

  function blockDefinitions(records){
    const definitions={};let section="",active=null,polyline=null;
    records.forEach(record=>{
      if(record.type==="SECTION"){section=first(record,2).toUpperCase();return;}
      if(record.type==="ENDSEC"){section="";active=null;polyline=null;return;}
      if(section!=="BLOCKS")return;
      if(record.type==="BLOCK"){active={name:first(record,2),base:point(record),primitives:[]};polyline=null;return;}
      if(record.type==="ENDBLK"){if(active?.name)definitions[active.name.toUpperCase()]=active;active=null;polyline=null;return;}
      if(!active)return;
      if(record.type==="POLYLINE"){polyline={type:"POLYLINE",layer:first(record,8,"0"),points:[],closed:(number(first(record,70))&1)===1};active.primitives.push(polyline);return;}
      if(record.type==="VERTEX"&&polyline){polyline.points.push(vertexPoint(record));return;}
      if(record.type==="SEQEND"){polyline=null;return;}
      const primitive=primitiveFromRecord(record);if(primitive&&(!primitive.points||primitive.points.length>=2))active.primitives.push(primitive);
    });
    return definitions;
  }

  function manifestFromDxf(source,options={}){
    const pairs=pairsFromAscii(source),records=recordsFromPairs(pairs),blocks=blockDefinitions(records),entities=[],topLevelGeometry=[];let section="",activeInsert=null,polyline=null,sequence=0;
    records.forEach(record=>{
      if(record.type==="SECTION"){section=first(record,2).toUpperCase();return;}if(record.type==="ENDSEC"){section="";activeInsert=null;polyline=null;return;}if(section!=="ENTITIES")return;
      if(record.type==="INSERT"){
        const entity={handle:first(record,5,`DXF-${++sequence}`),type:"INSERT",layer:first(record,8,"SIN_CAPA"),blockName:first(record,2),position:point(record),rotation:number(first(record,50)),scale:{x:number(first(record,41),1),y:number(first(record,42),1),z:number(first(record,43),1)},attributes:{}};entities.push(entity);activeInsert=entity;polyline=null;return;
      }
      if(record.type==="ATTRIB"&&activeInsert){const tag=first(record,2).toUpperCase();if(tag)activeInsert.attributes[tag]=first(record,1);return;}
      if(record.type==="SEQEND"){activeInsert=null;polyline=null;return;}
      if(record.type==="POLYLINE"){polyline={handle:first(record,5,`DXF-${++sequence}`),type:"POLYLINE",layer:first(record,8,"SIN_CAPA"),points:[],closed:(number(first(record,70))&1)===1,attributes:{}};entities.push(polyline);topLevelGeometry.push(polyline);activeInsert=null;return;}
      if(record.type==="VERTEX"&&polyline){polyline.points.push(vertexPoint(record));return;}
      const primitive=primitiveFromRecord(record);
      if(primitive){topLevelGeometry.push(primitive);if(["LINE","POLYLINE"].includes(primitive.type)&&primitive.points?.length>=2)entities.push({handle:first(record,5,`DXF-${++sequence}`),...primitive,attributes:{}});activeInsert=null;polyline=null;return;}
      activeInsert=null;
    });
    const previewGeometry=[...topLevelGeometry];
    entities.filter(entity=>entity.type==="INSERT").forEach(entity=>{
      const definition=blocks[String(entity.blockName||"").toUpperCase()];if(!definition)return;
      const expanded=definition.primitives.map(primitive=>expandPrimitive(primitive,entity,definition.base)).filter(Boolean);for(const primitive of expanded)previewGeometry.push(primitive);
      if(expanded.length)entity.bbox=boundsOf(expanded);
    });
    const usable=entities.filter(entity=>entity.type==="INSERT"||(entity.points?.length>=2));if(!usable.length)throw new Error("EL DXF NO CONTIENE INSERTS, LÍNEAS O POLILÍNEAS UTILIZABLES.");
    const units=String(options.units||headerUnit(pairs)||"M").toUpperCase(),drawingBounds=boundsOf(previewGeometry.length?previewGeometry:usable);
    return{schemaVersion:SCHEMA_VERSION,document:{id:options.documentId||`dxf-${Date.now().toString(36)}`,fileName:options.fileName||"MODELO_EVX.dxf",sourceFormat:"DXF_ASCII",units,bounds:drawingBounds,previewGeometry},entities:usable,importSummary:{sourceRecords:records.length,components:usable.filter(entity=>entity.type==="INSERT").length,connections:usable.filter(entity=>entity.type!=="INSERT").length,previewPrimitives:previewGeometry.length,blockDefinitions:Object.keys(blocks).length,discardedRows:entities.length-usable.length}};
  }

  const api={SCHEMA_VERSION,pairsFromAscii,recordsFromPairs,manifestFromDxf};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.EVOLUX_DXF_ASCII=api;
})(typeof window!=="undefined"?window:globalThis);
