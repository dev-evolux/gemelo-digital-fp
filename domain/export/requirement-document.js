(function(global){
  'use strict';

  const PAGE={width:595.28,height:841.89,margin:29};
  const COLORS={
    ink:'#111827',muted:'#64748b',line:'#cbd5e1',paper:'#ffffff',soft:'#f8fafc',yellow:'#facc15',yellowSoft:'#fffbeb',teal:'#0f766e',blue:'#1d4ed8',green:'#15803d',orange:'#b45309',violet:'#6d28d9',red:'#b91c1c'
  };
  const FAMILY_COLORS={TABLEROS:COLORS.ink,TP:COLORS.ink,TDA:COLORS.green,TDX:COLORS.blue,DRIVERBOX:'#9a3412','EXTRAS TABLEROS':COLORS.orange,'EXTRA TABLERO':COLORS.orange,LAMPARAS:'#ca8a04',LAMPARA:'#ca8a04','PRENSAS Y ACCESORIOS':'#475569',OTROS:COLORS.muted};

  function text(value){return String(value??'').replace(/[\u2010-\u2015]/g,'-').replace(/\s+/g,' ').trim();}
  function integer(value){const number=Number(value);return Number.isFinite(number)?Math.max(0,Math.round(number)):0;}
  function safeDate(value){const raw=text(value);return raw||new Date().toISOString();}
  function normalizeRow(row,index){return{line_id:text(row.line_id||`${index+1}`),family:text(row.family||row.section||'OTROS').toUpperCase(),evx_id:text(row.evx_id||row.id),description:text(row.description),configuration:text(row.configuration||row.obs||row.extraInfo),quantity:integer(row.quantity??row.qty),press_summary:text(row.press_summary||row.pressSummary)};}
  function normalizePayload(source={}){
    const document=source.document||{},center=source.center||{},summary=source.summary||{};
    return{
      schema_version:'evx.requirement.v1',
      document:{id:text(document.id||`EVX-REQ-${Date.now()}`),version:Math.max(1,integer(document.version)||1),status:text(document.status||'EMITIDO').toUpperCase(),created_at:safeDate(document.created_at),center_key:text(document.center_key)},
      center:{client:text(center.client),name:text(center.name),project_code:text(center.project_code),rna:text(center.rna),request_date:text(center.request_date),required_delivery:text(center.required_delivery),cages:integer(center.cages),cage_dimensions:text(center.cage_dimensions),layout:text(center.layout)},
      summary:{project_units:integer(summary.project_units),requested_units:integer(summary.requested_units),cages:integer(summary.cages||center.cages)},
      general_note:text(source.general_note),
      project_components:(source.project_components||[]).map(normalizeRow),
      requested_components:(source.requested_components||[]).map(normalizeRow)
    };
  }

  function hexToRgb(hex){const value=String(hex).replace('#','');return[0,2,4].map(index=>parseInt(value.slice(index,index+2),16)/255);}
  function colorCommand(hex,stroke=false){const [r,g,b]=hexToRgb(hex);return`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} ${stroke?'RG':'rg'}`;}
  function winAnsiHex(value){
    const special={8364:128,8218:130,402:131,8222:132,8230:133,8224:134,8225:135,710:136,8240:137,352:138,8249:139,338:140,381:142,8216:145,8217:146,8220:147,8221:148,8226:149,8211:150,8212:151,732:152,8482:153,353:154,8250:155,339:156,382:158,376:159};
    let output='';for(const char of text(value)){const code=char.codePointAt(0),byte=code<=255?code:special[code]??63;output+=byte.toString(16).padStart(2,'0');}return output;
  }
  function widthOf(value,size,bold=false){let units=0;for(const char of text(value)){if('ilI1.,:;|!'.includes(char))units+=.3;else if('MW@%#'.includes(char))units+=.92;else if(char===' ')units+=.3;else if(/[A-ZÁÉÍÓÚÑ]/.test(char))units+=.69;else units+=.59;}return units*size*(bold?1.03:1);}
  function wrap(value,maxWidth,size,bold=false,maxLines=8){
    const words=text(value).split(' ').filter(Boolean);if(!words.length)return['-'];const lines=[];let line='';
    for(const word of words){const candidate=line?`${line} ${word}`:word;if(widthOf(candidate,size,bold)<=maxWidth){line=candidate;continue;}if(line)lines.push(line);line=word;if(lines.length===maxLines-1)break;}
    if(line&&lines.length<maxLines)lines.push(line);if(lines.length===maxLines&&words.join(' ').length>lines.join(' ').length)lines[maxLines-1]=`${lines[maxLines-1].replace(/\.*$/,'')}...`;return lines;
  }
  function pdfStringHex(value){return`<${winAnsiHex(value)}>`;}

  function createPdf(payloadInput){
    const payload=normalizePayload(payloadInput),pages=[];let commands=[],cursor=0,pageNumber=0,tableActive=false;
    const push=command=>commands.push(command);
    const rect=(x,y,w,h,fill,stroke=null,radius=0)=>{void radius;push(`q ${fill?colorCommand(fill):''} ${stroke?colorCommand(stroke,true):''} ${x.toFixed(2)} ${(PAGE.height-y-h).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${fill&&stroke?'B':fill?'f':'S'} Q`);};
    const line=(x1,y1,x2,y2,stroke=COLORS.line,width=.7)=>push(`q ${colorCommand(stroke,true)} ${width} w ${x1.toFixed(2)} ${(PAGE.height-y1).toFixed(2)} m ${x2.toFixed(2)} ${(PAGE.height-y2).toFixed(2)} l S Q`);
    const drawText=(value,x,y,size=9,{bold=false,color=COLORS.ink,align='left'}={})=>{let px=x;const measured=widthOf(value,size,bold);if(align==='right')px=x-measured;else if(align==='center')px=x-measured/2;push(`BT /${bold?'F2':'F1'} ${size} Tf ${colorCommand(color)} 1 0 0 1 ${px.toFixed(2)} ${(PAGE.height-y).toFixed(2)} Tm ${pdfStringHex(value)} Tj ET`);};
    const paragraph=(value,x,y,maxWidth,size=8.5,opts={})=>{const lines=wrap(value,maxWidth,size,!!opts.bold,opts.maxLines||8),leading=opts.leading||size*1.28;lines.forEach((entry,index)=>drawText(entry,x,y+index*leading,size,opts));return{lines,height:lines.length*leading};};
    const footer=()=>{line(PAGE.margin,PAGE.height-29,PAGE.width-PAGE.margin,PAGE.height-29,'#e2e8f0',.6);drawText(`DOCUMENTO ${payload.document.id} - ${payload.schema_version}`,PAGE.margin,PAGE.height-16,6.7,{bold:true,color:COLORS.muted});drawText(`PAGINA ${pageNumber}`,PAGE.width-PAGE.margin,PAGE.height-16,6.7,{bold:true,color:COLORS.muted,align:'right'});};
    const header=()=>{
      rect(0,0,PAGE.width,78,COLORS.ink);rect(0,78,PAGE.width,5,COLORS.yellow);drawText('EVOLUX',PAGE.margin,31,20,{bold:true,color:COLORS.paper});drawText('REQUERIMIENTO A EVOLUX',PAGE.margin,53,10,{bold:true,color:COLORS.yellow});
      drawText(`${payload.center.client||'CLIENTE'} / ${payload.center.name||'CENTRO'}`,PAGE.width-PAGE.margin,29,10,{bold:true,color:COLORS.paper,align:'right'});drawText(`VERSION ${payload.document.version} - ${payload.document.status}`,PAGE.width-PAGE.margin,48,8,{bold:true,color:'#cbd5e1',align:'right'});drawText(new Date(payload.document.created_at).toLocaleString('es-CL'),PAGE.width-PAGE.margin,63,7,{color:'#94a3b8',align:'right'});cursor=103;
    };
    const newPage=()=>{if(commands.length){footer();pages.push(commands.join('\n'));}commands=[];pageNumber++;tableActive=false;header();};
    const ensureSpace=height=>{if(cursor+height>PAGE.height-43){newPage();return true;}return false;};
    const labelValue=(label,value,x,y,w)=>{drawText(label,x,y,6.5,{bold:true,color:COLORS.muted});paragraph(value||'-',x,y+12,w,8.4,{bold:true,maxLines:2});};
    const drawTableHeader=()=>{const x=PAGE.margin,widths=[75,72,207,143,40],labels=['FAMILIA','ID EVX','DESCRIPCION','CONFIGURACION / OBS.','CANT.'];let px=x;labels.forEach((label,index)=>{rect(px,cursor,widths[index],24,index===0?COLORS.ink:index===1?'#334155':index===2?COLORS.teal:index===3?COLORS.blue:'#a16207');drawText(label,index===4?px+widths[index]/2:px+6,cursor+15,6.6,{bold:true,color:COLORS.paper,align:index===4?'center':'left'});px+=widths[index];});cursor+=24;tableActive=true;};
    const drawRow=row=>{
      const widths=[75,72,207,143,40],values=[row.family,row.evx_id||'-',row.description||'-',row.configuration||row.press_summary||'-',String(row.quantity)],sizes=[7,7,7.4,7,9],bold=[true,true,true,false,true],lines=values.map((value,index)=>wrap(value,widths[index]-10,sizes[index],bold[index],index===2?5:4)),rowHeight=Math.max(24,...lines.map((entry,index)=>entry.length*sizes[index]*1.18+7));
      if(ensureSpace(rowHeight+2))drawTableHeader();let px=PAGE.margin;values.forEach((value,index)=>{const fill=index===0?(FAMILY_COLORS[row.family]||COLORS.muted):index===1?COLORS.soft:index===2?'#f0fdfa':index===3?'#eff6ff':COLORS.yellowSoft;rect(px,cursor,widths[index],rowHeight,fill,COLORS.paper);const entries=lines[index],color=index===0?COLORS.paper:COLORS.ink,align=index===4?'center':'left',tx=index===4?px+widths[index]/2:px+5;entries.forEach((entry,lineIndex)=>drawText(entry,tx,cursor+13+lineIndex*sizes[index]*1.25,sizes[index],{bold:bold[index],color,align}));px+=widths[index];});cursor+=rowHeight;
    };

    newPage();
    const cardW=(PAGE.width-PAGE.margin*2-16)/3;[['COMPONENTES PROYECTO',payload.summary.project_units],['UNIDADES SOLICITADAS',payload.summary.requested_units],['JAULAS',payload.summary.cages]].forEach(([label,value],index)=>{const x=PAGE.margin+index*(cardW+8);rect(x,cursor,cardW,48,index===1?COLORS.yellowSoft:COLORS.soft,index===1?COLORS.yellow:COLORS.line);drawText(label,x+9,cursor+16,6.7,{bold:true,color:COLORS.muted});drawText(String(value),x+9,cursor+37,16,{bold:true,color:index===1?'#854d0e':COLORS.ink});});cursor+=64;
    drawText('IDENTIFICACION DEL CENTRO',PAGE.margin,cursor,9,{bold:true,color:COLORS.teal});cursor+=13;line(PAGE.margin,cursor,PAGE.width-PAGE.margin,cursor,COLORS.teal,1.2);cursor+=15;
    const colW=(PAGE.width-PAGE.margin*2-18)/3,meta=[['CLIENTE',payload.center.client],['CENTRO',payload.center.name],['CODIGO PROYECTO',payload.center.project_code],['RNA',payload.center.rna],['FECHA REQUERIMIENTO',payload.center.request_date],['ENTREGA REQUERIDA',payload.center.required_delivery],['JAULAS',String(payload.center.cages||'-')],['DIMENSION JAULA',payload.center.cage_dimensions],['LAYOUT',payload.center.layout]];
    meta.forEach(([label,value],index)=>{const col=index%3,row=Math.floor(index/3);labelValue(label,value,PAGE.margin+col*(colW+9),cursor+row*39,colW);});cursor+=125;
    if(payload.general_note){const note=wrap(payload.general_note,PAGE.width-PAGE.margin*2-22,8,false,7),height=31+note.length*10;ensureSpace(height);rect(PAGE.margin,cursor,PAGE.width-PAGE.margin*2,height,COLORS.yellowSoft,'#fde68a');drawText('NOTA GENERAL / FABRICACION ESPECIAL',PAGE.margin+11,cursor+16,7.4,{bold:true,color:'#854d0e'});note.forEach((entry,index)=>drawText(entry,PAGE.margin+11,cursor+31+index*10,8,{color:'#713f12'}));cursor+=height+14;}
    drawText('COMPONENTES SOLICITADOS',PAGE.margin,cursor,11,{bold:true,color:COLORS.ink});drawText(`${payload.requested_components.length} LINEAS NORMALIZADAS`,PAGE.width-PAGE.margin,cursor,7,{bold:true,color:COLORS.muted,align:'right'});cursor+=13;drawTableHeader();
    payload.requested_components.forEach(drawRow);
    if(!payload.requested_components.length){rect(PAGE.margin,cursor,PAGE.width-PAGE.margin*2,46,COLORS.yellowSoft,'#fde68a');drawText('NO HAY COMPONENTES SOLICITADOS EN ESTA VERSION.',PAGE.width/2,cursor+28,9,{bold:true,color:'#92400e',align:'center'});cursor+=46;}
    cursor+=15;if(cursor+73<=PAGE.height-43){rect(PAGE.margin,cursor,PAGE.width-PAGE.margin*2,73,COLORS.soft,COLORS.line);drawText('TRAZABILIDAD DEL DOCUMENTO',PAGE.margin+12,cursor+18,7.5,{bold:true,color:COLORS.blue});paragraph(`ESQUEMA ${payload.schema_version} - ID ${payload.document.id} - CENTRO ${payload.document.center_key||payload.center.name} - VERSION ${payload.document.version}`,PAGE.margin+12,cursor+34,PAGE.width-PAGE.margin*2-24,7.4,{maxLines:3,color:COLORS.muted});drawText('ESTRUCTURA COMPATIBLE CON JSON, API Y PERSISTENCIA RELACIONAL.',PAGE.margin+12,cursor+62,7,{bold:true,color:COLORS.teal});cursor+=73;}
    footer();pages.push(commands.join('\n'));

    const objects=[null],fontRegular=3,fontBold=4,pageRefs=[];objects[fontRegular]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';objects[fontBold]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
    pages.forEach(content=>{const pageId=objects.length,streamId=pageId+1;pageRefs.push(`${pageId} 0 R`);objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE.width} ${PAGE.height}] /Resources << /Font << /F1 ${fontRegular} 0 R /F2 ${fontBold} 0 R >> >> /Contents ${streamId} 0 R >>`);objects.push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);});
    const infoId=objects.length;objects.push(`<< /Title ${pdfStringHex(`REQUERIMIENTO A EVOLUX - ${payload.center.name}`)} /Author ${pdfStringHex('EVOLUX')} /Subject ${pdfStringHex(payload.document.id)} /Creator ${pdfStringHex('EVOLUX Digital Twin')} >>`);objects[1]=`<< /Type /Catalog /Pages 2 0 R /PageMode /UseNone /ViewerPreferences << /DisplayDocTitle true >> >>`;objects[2]=`<< /Type /Pages /Kids [${pageRefs.join(' ')}] /Count ${pageRefs.length} >>`;
    let pdf='%PDF-1.4\n%EVX\n',offsets=[0];for(let index=1;index<objects.length;index++){offsets[index]=pdf.length;pdf+=`${index} 0 obj\n${objects[index]}\nendobj\n`;}const xref=pdf.length;pdf+=`xref\n0 ${objects.length}\n0000000000 65535 f \n`;for(let index=1;index<objects.length;index++)pdf+=`${String(offsets[index]).padStart(10,'0')} 00000 n \n`;pdf+=`trailer\n<< /Size ${objects.length} /Root 1 0 R /Info ${infoId} 0 R >>\nstartxref\n${xref}\n%%EOF`;
    return new TextEncoder().encode(pdf);
  }

  global.EVOLUX_REQUIREMENT_DOCUMENT=Object.freeze({SCHEMA_VERSION:'evx.requirement.v1',normalizePayload,pdfBytes:createPdf,jsonText:source=>JSON.stringify(normalizePayload(source),null,2)});
})(typeof window!=='undefined'?window:globalThis);
