# Pruebas y riesgos · Charlas

| Función | Prueba | Riesgo si falla | Último resultado |
|---|---|---|---|
| Radar: leer `eventos.json` | falta | No se ven las convocatorias o salen vencidas | sin prueba |
| Links del índice | falta | Link roto a la vista de un organizador | sin prueba |

## Control de cierre · 01/01/2027

| Función | Pruebas | Riesgo | Alcance comprobado |
|---|---|---|---|
| Radar de convocatorias | `tests/radar.test.cjs` | Alto | 3 casos con fechas y carga simulada. Falta validar navegación y pantallas de todas las charlas. |
| Documentación y registro | `scripts/test_cierre.py` | Alto | Detecta divergencias, ausencia y archivos vacíos. |
