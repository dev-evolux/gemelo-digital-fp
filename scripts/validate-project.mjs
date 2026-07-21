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
  "../data/digital-twins/gemelos-digitales.js"
];
for (const source of requiredScripts) {
  if (!html.includes(`<script src="${source}"></script>`)) throw new Error(`Referencia ausente: ${source}`);
  const resolved = path.resolve(root, "prototype", source);
  if (!fs.existsSync(resolved)) throw new Error(`Archivo referenciado inexistente: ${resolved}`);
}

for (const marker of ["id=\"p10\"", "id=\"p11\"", "requiredBoardsList", "requiredDriverBoxesList", "driverLampBindingList"]) {
  if (!html.includes(marker)) throw new Error(`Interfaz de instalación incompleta: ${marker}`);
}
if (html.includes("d.proyecto.driverBoxes")) throw new Error("Ruta inválida: driverbox pertenece al nivel raíz del snapshot");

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

console.log(`OK · prototipo, gemelo ${twin.twinId} y reglas EVX ${rules.schemaVersion} consistentes`);
