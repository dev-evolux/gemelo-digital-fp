import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

const html = read("prototype/formulario-requerimiento.html");
for (const [index, match] of [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].entries()) {
  if (match[1].trim()) new vm.Script(match[1], { filename: `prototype-inline-${index}.js` });
}

const requiredScripts = [
  "../domain/configuration/reglas-configuracion-evx.js",
  "../data/digital-twins/gemelos-digitales.js",
  "../domain/cad/dxf-ascii-parser.js",
  "../domain/cad/cad-recognition.js",
  "../domain/export/requirement-document.js"
];
for (const source of requiredScripts) {
  if (!html.includes(`<script src="${source}`)) throw new Error(`Referencia ausente: ${source}`);
  const resolved = path.resolve(root, "prototype", source);
  if (!fs.existsSync(resolved)) throw new Error(`Archivo referenciado inexistente: ${resolved}`);
}
const layoutBoardInitializer = html.match(/function layoutBoardConfig\([\s\S]*?function boardConfigByUid/)?.[0] || "";
const layoutBoardInitializerCode = layoutBoardInitializer.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
for (const forbidden of ["defaultPressIds(node)", "inferredBoardItemId(node)", "trayOf(", "spatialInventory("]) {
  if (layoutBoardInitializerCode.includes(forbidden)) throw new Error(`Recursión inválida: layoutBoardConfig no debe reingresar al inventario mediante ${forbidden}`);
}

for (const marker of ["id=\"p10\"", "id=\"p11\"", "requiredBoardsList", "requiredDriverBoxesList", "driverLampBindingList"]) {
  if (!html.includes(marker)) throw new Error(`Interfaz de instalación incompleta: ${marker}`);
}
for (const marker of ["IMPORTAR DXF O CSV", "EVOLUX_DXF_ASCII", "DXF PILOTO", "componentManufacturingList", "layoutGraphPanel", "layoutComponentsPanel", "directCadDrawingAvailable", "cadBaseDrawingMarkup", "SOLICITAR FABRICACIÓN EVOLUX", "addManualLayoutComponent", "addQuickComponent('HARNESS')", "componentTechnicalMarkup", "inferredBoardItemId", "REGLA EVX INFERIDA DESDE CAD", "writing-mode:vertical-rl", "acceptCadConnections", "cadProjectionTransform", "projectCadPosition", "projectCadCandidatePoint", "layoutSelectionPanel", "layoutTopPad", "modelViewMemory", "captureModelViewMemory", "restoreModelViewMemory", "PROJECT_SECTIONS", "INSTALACIÓN Y SERIALIZACIÓN", "graphConnectedLayout", "VINCULACIÓN FÍSICA DE PRENSAS", "DB-HARNESS", "INDUSTRIAL_BLUE_KIT_DEFAULTS", "pressEditorBound", "request-panel-evolux", "equipmentSerialRequired", "requestSubmissionRecordForKey", "FABRICACIÓN ESPECIAL O NOTA GENERAL", "downloadLatestRequirementPdfTop", "downloadLatestRequirementPdfBottom", "requirementDocumentPayload"]) {
  if (!html.includes(marker)) throw new Error(`Interfaz V2 incompleta: ${marker}`);
}
for (const marker of ["LAYOUT Y COMPONENTES", "layoutWorkspaceMode", "openRequirementFromComponents", "installationSerialDrawerMarkup", "focusInstallationSerialForNode", "SERIALES DEL MODELO", "SELECCIONA UN COMPONENTE EN EL LAYOUT PARA ABRIR SU FICHA"]) {
  if (!html.includes(marker)) throw new Error(`Mesa unificada de layout/serialización incompleta: ${marker}`);
}
const projectSectionsSource = html.match(/const PROJECT_SECTIONS = \[[\s\S]*?\n\];/)?.[0] || "";
if ((projectSectionsSource.match(/\{id:/g) || []).length !== 2 || projectSectionsSource.includes("id:'request'") || !projectSectionsSource.includes("label:'LAYOUT Y COMPONENTES'")) throw new Error("La barra superior debe contener únicamente Layout y Componentes e Instalación y Serialización");
const layoutSelectionSource = html.match(/const finishDrag = \(\)=>\{[\s\S]*?svg\.addEventListener\('pointerup'/)?.[0] || "";
if (!layoutSelectionSource.includes("focusInstallationSerialForNode(node)")) throw new Error("La selección del layout no enfoca automáticamente la ficha de serialización");
if (!html.includes("arneses:projectHarnessExportRows()")) throw new Error("Los seriales de arneses originados en el layout no forman parte del modelo exportado");
if (!html.includes('id="layoutGraphPanel" hidden') || !html.includes('id="layoutGraphToggle" hidden')) throw new Error("La ventana de conexiones debe permanecer oculta en esta etapa");
const confirmRequirementSource = html.match(/function confirmAndDownloadEvoluxRequirement\(\)[\s\S]*?\n\}/)?.[0] || "";
if (!confirmRequirementSource.includes("application/pdf") || confirmRequirementSource.includes(".xlsx")) throw new Error("La emisión del requerimiento debe descargar PDF en reemplazo de XLSX");
if (html.includes("separateOverlappingCadNodes")) throw new Error("La importación CAD no debe desplazar automáticamente componentes detectados");
if (html.includes("selectedLabelLayer")) throw new Error("El rótulo seleccionado debe mostrarse fuera del SVG, no superpuesto al plano");
if (html.includes('accept=".dwg')) throw new Error("La interfaz V2 no debe aceptar DWG directo");
if (html.includes("d.proyecto.driverBoxes")) throw new Error("Ruta inválida: driverbox pertenece al nivel raíz del snapshot");

const documentSandbox = { TextEncoder };
vm.createContext(documentSandbox);
vm.runInContext(read("domain/export/requirement-document.js"), documentSandbox, { filename: "requirement-document.js" });
const requirementDocument = documentSandbox.EVOLUX_REQUIREMENT_DOCUMENT;
const sampleRequirementPayload = requirementDocument.normalizePayload({
  document: { id: "EVX-REQ-TEST-V01", version: 1, status: "EMITIDO", created_at: "2026-07-29T12:00:00.000Z", center_key: "test" },
  center: { client: "MULTI X", name: "STOKES", project_code: "TEST-01", cages: 14, cage_dimensions: "40x40" },
  summary: { project_units: 53, requested_units: 22, cages: 14 },
  general_note: "Prueba de contrato documental normalizado.",
  requested_components: Array.from({ length: 28 }, (_, index) => ({ section: index < 8 ? "TABLEROS" : index < 16 ? "LAMPARAS" : "PRENSAS Y ACCESORIOS", id: `EVX-${index}`, description: `COMPONENTE DE PRUEBA ${index}`, obs: "CONFIGURACION TECNICA", qty: index + 1 }))
});
const samplePdf = requirementDocument.pdfBytes(sampleRequirementPayload);
const samplePdfText = Buffer.from(samplePdf).toString("latin1");
if (!samplePdfText.startsWith("%PDF-1.4") || !samplePdfText.includes("/Type /Catalog") || !samplePdfText.includes("/Count 2")) throw new Error("El generador PDF no produce un documento multipágina válido");
if (requirementDocument.jsonText(sampleRequirementPayload) !== JSON.stringify(sampleRequirementPayload, null, 2)) throw new Error("PDF y JSON no comparten el mismo contrato normalizado");

const twin = JSON.parse(read("data/digital-twins/gemelo-digital-stokes.json"));
const twinSandbox = { window: {} };
vm.createContext(twinSandbox);
vm.runInContext(read("data/digital-twins/gemelos-digitales.js"), twinSandbox, { filename: "gemelos-digitales.js" });
const transportedTwin = twinSandbox.window.EVOLUX_DIGITAL_TWINS?.[twin.twinId];
if (JSON.stringify(twin) !== JSON.stringify(transportedTwin)) throw new Error("El transporte file:// difiere del JSON canónico");

for (const document of twin.sourceDocuments || []) {
  if (path.isAbsolute(document.file)) throw new Error(`Ruta local absoluta no publicable: ${document.file}`);
}

const rulesSandbox = { window: {} };
vm.createContext(rulesSandbox);
vm.runInContext(read("domain/configuration/reglas-configuracion-evx.js"), rulesSandbox, { filename: "reglas-configuracion-evx.js" });
const rules = rulesSandbox.window.EVOLUX_CONFIGURATION_RULES;
const ax22 = rules.boardModels["0205051"];
const ax23 = rules.boardModels["0205052"];
const ax23Layout = rules.enclosures[ax23.enclosure].layouts[ax23.layout];
if (rules.tdxVisuals["0205051"].type !== "AX2.2" || ax22.layout !== "AX22_IP67_TRIANGLE") throw new Error("Mapeo 0205051/AX2.2 inválido");
if (rules.tdxVisuals["0205052"].type !== "AX2.3" || ax23.layout !== "AX23_SINGLE_LEFT") throw new Error("Mapeo 0205052/AX2.3 inválido");
if (ax23Layout.slots.length !== 1 || ax23Layout.slots[0].x !== 3.5 || ax23Layout.maxPresses !== 1) throw new Error("Geometría AX2.3 inválida");

const cadSandbox = {};
vm.createContext(cadSandbox);
vm.runInContext(read("domain/cad/dxf-ascii-parser.js"), cadSandbox, { filename: "dxf-ascii-parser.js" });
vm.runInContext(read("domain/cad/cad-recognition.js"), cadSandbox, { filename: "cad-recognition.js" });
const cadEngine = cadSandbox.EVOLUX_CAD_RECOGNITION;
const dxfParser = cadSandbox.EVOLUX_DXF_ASCII;
const cadManifest = JSON.parse(read("data/cad/manifiesto-demostracion-layout.json"));
const cadResult = cadEngine.recognize(cadManifest);
if (cadResult.candidates.length !== 6) throw new Error(`Reconocimiento CAD inesperado: ${cadResult.candidates.length} candidatos`);
for (const kind of ["CAGE", "TP", "TDA", "TDX", "DB"]) {
  if (!cadResult.candidates.some(candidate => candidate.kind === kind)) throw new Error(`Reconocimiento CAD sin candidato ${kind}`);
}
if (!cadResult.candidates.every(candidate => candidate.confidence >= 0.8)) throw new Error("El manifest CAD estructurado no alcanza confianza alta");
const reconciledCad = cadEngine.reconcile(cadResult.candidates, [
  { key: "asset:tda-1", kind: "TDA", label: "TDA JX4 · TDA-DEMO-01", identity: { serial: "TDA-DEMO-01", type: "TDA JX4" }, meta: { itemId: "0205013" } },
  { key: "asset:tdx-1", kind: "TDX", label: "TDX AX2.1", identity: { type: "TDX AX2.1" }, meta: { itemId: "0205047" } },
  { key: "asset:db-1", kind: "DB", label: "DRIVERBOX · DB0121", identity: { serial: "DB0121", type: "DRIVERBOX JX2" }, meta: {} }
]);
if (reconciledCad.find(candidate => candidate.kind === "TDA")?.match?.key !== "asset:tda-1") throw new Error("Conciliación CAD por serial/EVX_ID inválida");
if (reconciledCad.find(candidate => candidate.kind === "TDX")?.match?.key !== "asset:tdx-1") throw new Error("Conciliación CAD por EVX_ID inválida");
const projectedPoint = cadEngine.projectPoint({ x: 80, y: 45 }, cadResult.document.bounds, { minX: 10, minY: 20, maxX: 210, maxY: 120 });
if (projectedPoint.x !== 110 || projectedPoint.y !== 70) throw new Error("Proyección de coordenadas CAD inválida");
const cageProjection = cadEngine.fitAnchoredProjection([
  { source:{x:100,y:200}, target:{x:46,y:352} },
  { source:{x:145,y:200}, target:{x:168,y:352} }
], 2.4);
const projectedCageA = cadEngine.applyProjection({x:100,y:200}, cageProjection);
const projectedCageB = cadEngine.applyProjection({x:145,y:200}, cageProjection);
const projectedRelative = cadEngine.applyProjection({x:90,y:210}, cageProjection);
if (Math.abs(projectedCageA.x-46)>1e-6 || Math.abs(projectedCageA.y-352)>1e-6 || Math.abs(projectedCageB.x-168)>1e-6 || Math.abs(projectedCageB.y-352)>1e-6) throw new Error("La proyección anclada no conserva las posiciones de las jaulas");
if (!(projectedRelative.x<projectedCageA.x && projectedRelative.y<projectedCageA.y)) throw new Error("La proyección anclada no conserva la orientación relativa CAD");
if (Math.abs(cageProjection.sy + 2.4)>1e-6) throw new Error("La proyección horizontal debe conservar la escala física vertical CAD");
const almostAlignedProjection = cadEngine.fitAnchoredProjection([
  { source:{x:100,y:200.00}, target:{x:46,y:352} },
  { source:{x:145,y:200.02}, target:{x:168,y:352} },
  { source:{x:190,y:199.99}, target:{x:290,y:352} }
], 2.4);
const projectedAboveAlignedRow = cadEngine.applyProjection({x:145,y:220}, almostAlignedProjection);
if (Math.abs(almostAlignedProjection.sy)<1 || projectedAboveAlignedRow.y>=352) throw new Error("La proyección CAD no debe colapsar el eje Y cuando una fila de jaulas presenta tolerancias de alineación");
const harnessCenter = cadEngine.rotatedLocalPoint({x:0,y:25.45}, 0, {x:20,y:1.25});
if (Math.abs(harnessCenter.x-20)>1e-6 || Math.abs(harnessCenter.y-26.7)>1e-6) throw new Error("El centro geométrico del arnés no se deriva correctamente desde su punto INSERT");

const cadCsvManifest = cadEngine.manifestFromCsv(read("data/cad/ejemplo-importacion-autocad.csv"), { fileName: "ejemplo-importacion-autocad.csv", units: "M" });
const cadCsvResult = cadEngine.recognize(cadCsvManifest);
if (cadCsvManifest.importSummary.importedRows !== 10 || cadCsvManifest.importSummary.components !== 7 || cadCsvManifest.importSummary.connections !== 3 || cadCsvManifest.importSummary.discardedRows !== 0) throw new Error("Importación CSV AutoCAD V2 incompleta");
for (const kind of ["CAGE", "TP", "TDA", "TDX", "DB", "HARNESS"]) {
  if (!cadCsvResult.candidates.some(candidate => candidate.kind === kind)) throw new Error(`CSV AutoCAD sin candidato ${kind}`);
}
const harnessCandidate = cadCsvResult.candidates.find(candidate => candidate.kind === "HARNESS");
if (harnessCandidate.identity.harnessType !== "B-1" || harnessCandidate.derivedLamps.length !== 2) throw new Error("El arnés B-1 no deriva sus dos lámparas");
if (cadCsvResult.connectionCandidates.length !== 3) throw new Error("No se reconocieron las tres conexiones CAD");
const dbConnection = cadCsvResult.connectionCandidates.find(connection => connection.relation === "DRIVERBOX");
if (!dbConnection || dbConnection.allowedPresses.join(",") !== "NW17") throw new Error("La conexión TDX-DB no exige NW17");
if (dbConnection.sourceCandidateId === dbConnection.targetCandidateId) throw new Error("La conexión CAD resolvió el mismo bloque en ambos extremos");
const localeCsv = 'NOMBRE_BLOQUE;CAPA;POSICION_X;POSICION_Y;TIPO_COMPONENTE\n"EVX_TDA";"EVX_TDA";"12,5";"7,25";"TDA"\n';
const localeManifest = cadEngine.manifestFromCsv(localeCsv, { units: "M" });
if (localeManifest.entities[0].position.x !== 12.5 || localeManifest.entities[0].position.y !== 7.25) throw new Error("CSV AutoCAD no interpreta decimales locales");
const masterBlockClassification = cadEngine.classifyEntity({ type:"INSERT", blockName:"EVX_TDA_JX4", layer:"EVX_TDA", position:{x:0,y:0}, attributes:{} });
if (masterBlockClassification.kind !== "TDA" || masterBlockClassification.confidence < .8) throw new Error("Un bloque maestro EVX válido no alcanza confianza alta sin atributos opcionales");

const alignmentManifest = cadEngine.manifestFromCsv(read("data/cad/prueba-alineacion-dos-jaulas.csv"), { fileName: "prueba-alineacion-dos-jaulas.csv", units: "M" });
const alignmentRecognition = cadEngine.recognize(alignmentManifest);
const alignedHarnesses = alignmentRecognition.candidates.filter(candidate => candidate.kind === "HARNESS");
if (alignedHarnesses.length !== 2 || !alignedHarnesses.every(candidate => candidate.identity.cageId === "101")) throw new Error("Los dos arneses del piloto deben quedar vinculados a la jaula 101");

const dxfManifest = dxfParser.manifestFromDxf(read("data/cad/piloto-dos-jaulas-evx.dxf"), { fileName: "piloto-dos-jaulas-evx.dxf" });
const dxfRecognition = cadEngine.recognize(dxfManifest);
if (dxfManifest.importSummary.components !== 8 || dxfManifest.importSummary.connections !== 4) throw new Error("El DXF piloto no conserva sus 8 INSERT y 4 conexiones");
if (!Array.isArray(dxfManifest.document.previewGeometry) || dxfManifest.document.previewGeometry.length < 12) throw new Error("El DXF piloto no expone geometría vectorial suficiente para el fondo del layout");
if (!dxfRecognition.candidates.filter(candidate => candidate.kind !== "CAGE").every(candidate => candidate.bbox && candidate.bbox.maxX > candidate.bbox.minX && candidate.bbox.maxY > candidate.bbox.minY)) throw new Error("Los bloques DXF no conservan su envolvente para resaltado y centrado");
if (dxfRecognition.candidates.filter(candidate => candidate.kind === "CAGE").length !== 2) throw new Error("El DXF piloto no reconoce sus dos jaulas");
if (dxfRecognition.candidates.filter(candidate => candidate.kind === "HARNESS").length !== 2) throw new Error("El DXF piloto no reconoce sus dos AS");
if (!dxfRecognition.candidates.filter(candidate => candidate.kind === "HARNESS").every(candidate => candidate.identity.cageId === "101")) throw new Error("Los AS del DXF piloto no quedan asociados a la jaula 101");
for (const relation of ["ALIMENTACION", "DERIVACION", "DRIVERBOX", "DB_AS"]) {
  const connection = dxfRecognition.connectionCandidates.find(candidate => candidate.relation === relation);
  if (!connection || connection.confidence < 0.8) throw new Error(`Conexión DXF ${relation} ausente o de baja confianza`);
}

const demoManifest = cadEngine.manifestFromCsv(read("data/cad/proyecto-demo-cad-v2.csv"), { fileName: "proyecto-demo-cad-v2.csv", units: "M" });
const demoRecognition = cadEngine.recognize(demoManifest);
if (demoManifest.importSummary.components !== 13 || demoManifest.importSummary.connections !== 6 || demoManifest.importSummary.discardedRows !== 0) throw new Error("Proyecto demostrativo CAD incompleto");
if (demoRecognition.candidates.filter(candidate => candidate.kind === "HARNESS").length !== 3) throw new Error("El demo no contiene tres arneses");
if (demoRecognition.connectionCandidates.filter(connection => connection.relation === "DRIVERBOX").length !== 2) throw new Error("El demo no contiene las dos derivaciones TDX-DB");
if (!demoRecognition.connectionCandidates.some(connection => connection.relation === "ESTIMADOR" && connection.allowedPresses[0] === "NW12")) throw new Error("El demo no contiene la conexión NW12 del estimador");

JSON.parse(read("backend/cad/schemas/cad-manifest.schema.json"));

if (!rules.connectionRules.some(rule => rule.relation === "DRIVERBOX" && rule.presses.length === 1 && rule.presses[0] === "NW17" && rule.limits.DB === 1)) throw new Error("Regla de entrada única DriverBox ausente");
if (rules.pressTypes.TRISHOT_M20.connectionEligible !== false || rules.pressTypes.TRISHOT_M20.role !== "GROUND_ONLY") throw new Error("TriShot no está aislado de las conexiones eléctricas");
if (rules.defaultPresses.TDX["0205052"].join(",") !== "NW36,NW17,NW17,NW12") throw new Error("Prensas por defecto del TDX AX2.3 inválidas");

for (const requiredFile of ["backend/cad/openapi.yaml", "backend/cad/schemas/cad-manifest.schema.json", "backend/cad/migrations/001_cad_recognition.sql", "backend/cad/dxf_to_manifest.py", "backend/cad/requirements.txt", "docs/reconocimiento-cad-v2.md", "docs/piloto-autocad-csv.md", "docs/piloto-autocad-dxf.md", "domain/cad/dxf-ascii-parser.js", "scripts/generate-dxf-pilot.py", "tools/autocad/EVX_EXPORTAR_COMPONENTES_CSV.lsp", "tools/autocad/EVX_CREAR_BLOQUES_PILOTO.lsp", "data/cad/plantilla-importacion-autocad.csv", "data/cad/proyecto-demo-cad-v2.csv", "data/cad/prueba-alineacion-dos-jaulas.csv", "data/cad/piloto-dos-jaulas-evx.dxf", "data/cad/piloto-dos-jaulas-evx.manifest.json"]) {
  if (!fs.existsSync(path.join(root, requiredFile))) throw new Error(`Contrato CAD ausente: ${requiredFile}`);
}

const cadBlocksLisp = read("tools/autocad/EVX_CREAR_BLOQUES_PILOTO.lsp");
for (const marker of ["EVXINSERTARARNESENJAULA", "ID_JAULA", "ID_ARNES"]) {
  if (!cadBlocksLisp.includes(marker)) throw new Error(`Herramienta AutoCAD incompleta: ${marker}`);
}
const lispWithoutStringsOrComments = cadBlocksLisp
  .split("\n").map(line => line.replace(/;.*$/, "")).join("\n")
  .replace(/"(?:[^"\\]|\\.)*"/g, "");
let lispBalance = 0;
for (const char of lispWithoutStringsOrComments) {
  if (char === "(") lispBalance += 1;
  if (char === ")") lispBalance -= 1;
  if (lispBalance < 0) throw new Error("EVX_CREAR_BLOQUES_PILOTO.lsp contiene un cierre de paréntesis adelantado");
}
if (lispBalance !== 0) throw new Error(`EVX_CREAR_BLOQUES_PILOTO.lsp tiene balance de paréntesis ${lispBalance}`);

console.log(`OK · prototipo, gemelo ${twin.twinId}, reglas EVX ${rules.schemaVersion} y reconocimiento CAD ${cadEngine.RULESET_VERSION} consistentes`);
