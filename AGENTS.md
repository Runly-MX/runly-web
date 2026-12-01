# Runly Web — Agent Instructions

## Git y almacenamiento de desarrollo

- Trabajar sobre `main`. No crear worktrees, ramas de tarea ni clones adicionales
  sin autorización expresa. No duplicar una instalación completa por cada prueba;
  reutilizar laboratorios cuando su aislamiento lo permita.
- Antes de builds Docker o pruebas pesadas, medir el espacio real de las unidades
  del workspace, temporales y Docker/WSL. Con menos de **50 GiB libres**, no iniciar
  ese trabajo salvo autorización expresa con presupuesto comprobado. Comprobar
  Windows además del espacio disponible dentro de Linux.
- Registrar propietario (proyecto y sesión), commit, finalidad y vencimiento de
  contenedores, volúmenes y carpetas temporales. Limpiarlos al terminar, fallar o
  recibir una interrupción, con `finally` y cierre idempotente; verificar el cierre
  y no silenciar errores que dejen recursos huérfanos.
- Conservar fuentes, configuraciones, datos únicos y evidencia final. No eliminar
  recursos de otras sesiones, historiales de conversaciones, credenciales ni
  archivos personales; no usar purgas indiscriminadas de volúmenes.
- No acumular imágenes de cada iteración: definir retención, preservar releases y
  revisar consumo y límites GC de BuildKit. No crear constructores para eludirlos.
  Los nuevos laboratorios deben rotar logs (`max-size: 10m`, `max-file: 3`, o un
  presupuesto explícito equivalente) y limitar builds, capturas, trazas y snapshots.
- Informar al cierre recursos creados, reutilizados, eliminados y conservados,
  tamaños y motivo de retención. Distinguir bytes exclusivos, capas y hardlinks
  compartidos, espacio interno del VHDX y recuperación real en Windows.
- No compactar VHDX activos. Coordinar y autorizar previamente interrupciones de
  Docker/WSL, y verificar servicios y datos tras restaurarlos.

## Developer documentation (generated, do not edit)

`src/content/developers/*.md` is a generated copy of `runly/docs/developers/*.md`
(runly-erp), which is the single source for runly.mx, the Builder ZIP and the
Developer Hub MCP docs. Never edit these pages here: change them in runly-erp and
run `node scripts/sync-help-content.mjs`. `.sync-manifest.json` records what was
last synced; the script refuses to run when a page was hand-edited here or exists
only here. After syncing, refresh the Hub with
`node scripts/sync-mcp-docs.mjs ../runly-web` in `../runly-developer-hub`.

Module help (`src/content/help/`) is likewise generated from
`runly/apps/api/src/manifests/official/help` by the same script.

## Module capabilities (generated, do not edit)

`src/data/module-capabilities.json` (the "Lo que puedes hacer" cards and compatibility
chips on every module docs page) is copied from
`runly/apps/api/src/manifests/official/help/capabilities.json` by
`node scripts/sync-help-content.mjs`. Edit it in runly, next to the module help, in the
same change that adds or changes a module feature, then sync. `modules.ts` (the grid)
still lives here and must list every module that has help.
