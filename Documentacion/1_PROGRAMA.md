# 1. Programa y Arquitectura de work-finder (Finder Work)

## Vision general
**Finder Work** es un CRM local de postulaciones de empleo basado en Python (biblioteca estándar), SQLite (`App/crm.db`) y una interfaz web servida en `http://127.0.0.1:8765`.

## Arquitectura y módulos
- `App/server.py`: servidor HTTP local y endpoints del CRM.
- `App/cli.py` + `App/storage.py`: capa de transacciones y persistencia SQLite.
- `App/scoring.py` / `App/scoring.js`: motor de puntuación de vacantes.
- `App/index.html` + `App/page.js` + `App/lists.js`: vistas del embudo, vacantes, borradores y ajustes.
- `App/tests.py`: pruebas unitarias e integración de puntaje y almacenamiento.

## Verificación
- `python App/tests.py`
