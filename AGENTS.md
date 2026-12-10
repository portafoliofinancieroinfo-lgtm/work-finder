# AGENTS.md — work-finder (Finder Work)

Contrato operativo para agentes de código en `work-finder` (`c:\Proyectos\work-finder`).

## Propósito del repositorio
CRM local de postulaciones de empleo en Python (stdlib + SQLite `App/crm.db`) con interfaz web en `App/index.html` (`http://localhost:8765`), operado con hooks y flujos de `.claude/`.

## Estructura y fronteras
- `App/server.py`: servidor HTTP local en `127.0.0.1:8765`.
- `App/cli.py`: única vía autorizada para mutar `App/crm.db` con validaciones y transacciones.
- `App/storage.py`: persistencia SQLite y esquema.
- `App/scoring.py` y `App/scoring.js`: cálculo de puntaje de vacantes (sincronizados).
- `App/init_db.py`: inicialización (`--demo`, `--plantilla`, base real).
- `App/index.html`, `App/page.js`, `App/lists.js`: interfaz del CRM.
- `App/tests.py`: suite de pruebas automatizadas.

## Verificación
- Tests: `python App/tests.py`
- Arranque local: `python App/server.py`

## Convenciones
- Nunca escribir `App/crm.db` por fuera de `App/cli.py`.
- No commitear `profile.json`, `App/crm.db` ni datos personales de `Resume/cv.pdf`.
