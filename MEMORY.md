# MEMORY · Charlas

## Cierre verificable

El control local usa Python 3 y las herramientas de prueba del proyecto. Si un archivo cambia de nombre, actualizar conjuntamente su registro y las pruebas. Para revisar radar de convocatorias ejecutar `python scripts/cierre.py`. El proceso devuelve un código de error si una comprobación falla.

Decisiones y datos técnicos que siguen valiendo.

- Una carpeta por charla, con `index.html` y `artifact.json` (versión publicada y hash).
- El repo es público: nada de contactos, precios ni datos de clientes.
- El índice de charlas del README salió de cesarriat.com/charlas.html el 25/12/2026.
