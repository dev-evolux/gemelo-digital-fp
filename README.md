# GEMELO DIGITAL DE FOTOPERIODO

Repositorio de trabajo para transformar el piloto EVOLUX en una aplicación con persistencia versionada. El prototipo visual continúa siendo ejecutable sin servidor, mientras que las reglas técnicas, los datos canónicos y la arquitectura del backend quedan separados explícitamente.

## ESTRUCTURA

```text
prototype/                         Interfaz HTML/SVG actualmente operativa
domain/configuration/              Reglas técnicas EVX versionadas
data/digital-twins/                Instantáneas canónicas y transporte file://
backend/                           Frontera propuesta para API y persistencia
docs/                              Arquitectura y trazabilidad del piloto
scripts/                           Validaciones de integridad del repositorio
```

El archivo canónico de Stokes es [`data/digital-twins/gemelo-digital-stokes.json`](data/digital-twins/gemelo-digital-stokes.json). [`data/digital-twins/gemelos-digitales.js`](data/digital-twins/gemelos-digitales.js) es una proyección generada para que el prototipo pueda cargar datos directamente desde `file://`; no debe editarse como fuente primaria.

## REVISIÓN DEL PILOTO

Abra [`prototype/gemelo-stokes.html`](prototype/gemelo-stokes.html) para cargar directamente Stokes, o [`prototype/formulario-requerimiento.html`](prototype/formulario-requerimiento.html) para entrar por la pantalla de centros. Las dependencias del prototipo se resuelven desde las carpetas `domain/` y `data/`, por lo que debe conservarse la estructura del repositorio.

## VALIDACIÓN

```bash
npm test
```

La validación comprueba sintaxis JavaScript, JSON canónico, paridad entre JSON y transporte `file://`, referencias del prototipo y las asignaciones críticas `0205051 → AX2.2 IP67` y `0205052 → AX2.3`.

## SIGUIENTE FRONTERA DE BACKEND

La propuesta técnica completa está en [`docs/arquitectura-backend.md`](docs/arquitectura-backend.md). El primer incremento debe implementar centros y requerimientos versionados antes de migrar activos, relaciones y layouts. La decisión pendiente es si este repositorio desplegará un servicio autónomo o si sus módulos se integrarán al proyecto Next.js/Prisma de `evolux-system-master`; el contrato de datos debe mantenerse igual en ambas alternativas.
