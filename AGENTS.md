# Charlas: reglas para cualquier IA

1. Leé `STATUS.md` y `MEMORY.md` antes de cambiar algo. Mirá `git status` y no pises cambios de otra sesión.
2. Cada función nueva o cambiada deja un flag: dónde empezó, dónde terminó o dónde se rompió. Sin claves ni datos personales.
3. Cada función tiene su propia prueba, en el lenguaje del proyecto, con un caso bueno y uno que falle. Se conserva y corre en cada cambio.
4. Si algo falla, buscá la causa con el flag. No repitas intentos a ciegas.
5. Cada variable de entorno va en `.env.example`, sin valores reales. `.env` no se lee ni se sube.
6. Al terminar, actualizá `MATRIZ.md`, `STATUS.md` y `BITACORA.md`. Firmá en la bitácora si sos Claude o ChatGPT.
7. Publicar en producción necesita el OK de César.

## De este proyecto
- Pruebas: ejecutá el control de cierre desde la raíz.

## Cierre de cambios

- Al empezar, compará el estado del clon, la rama y el commit con GitHub. Conservá los cambios de otras sesiones. Frená ante conflictos y revisá la diferencia antes de integrar.
- Antes de tocar código, escribí el criterio en la especificación y una prueba de éxito, error y borde. Conservá cada prueba y registrá función, criterio, riesgo y archivos. Sumala al control de cierre.
- Registrá inicio, fin o error con función, archivo, línea y causa segura. Excluí valores privados. Revisá el recorrido antes de corregir.
- En cada cambio ejecutá `python scripts/cierre.py`. Si falla, corregí la causa. En pantalla verificá controles y acciones, legibilidad, contraste y solapamiento a 1440, 768 y 390 px.
- Para cerrar, actualizá estado, memoria, bitácora y matriz. Anotá qué quedó sin probar y verificá el commit de revisión. No publiques en producción sin autorización.
