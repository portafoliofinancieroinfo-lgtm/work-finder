# ADR 001: Persistencia SQLite local mediante CLI transaccional

## Estado
Aceptado

## Contexto
El CRM se opera asistido por agentes de IA y necesita evitar escrituras parciales o inconsistentes sobre `App/crm.db`.

## Decisión
Centralizar toda escritura a SQLite en `App/cli.py` + `App/storage.py` con validaciones estrictas y transacciones atómicas, respaldado por hooks en `.claude/settings.json`.

## Consecuencias
- Cero dependencias externas (solo biblioteca estándar de Python).
- Trazabilidad y seguridad en cada operación sobre vacantes y borradores.
