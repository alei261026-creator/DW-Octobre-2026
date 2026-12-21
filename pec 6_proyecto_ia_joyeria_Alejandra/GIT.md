# GIT.md — Estrategia de ramas · Joyería Rubí (PEC 6)

Este proyecto separa el trabajo de las IA del trabajo manual mediante **ramas dedicadas**. Así se ve con claridad qué generó OpenCode y qué se corrigió después, y se puede revisar cada pieza antes de integrarla. Sigue la estructura de la plantilla del profesor (`imagenes/prototipos.img/archivos_md_referencia/GIT.md`) y la adapta a las 7 páginas y al catálogo de 115 productos.

> La carpeta de trabajo actual **no es todavía un repositorio Git**. Esta es la estrategia a seguir al inicializar el repositorio para publicar la web en GitHub Pages. Mientras tanto, los MD de `archivos_md/` y los scripts de validación sirven para dejar constancia del proceso.

## Ramas principales
- `main` — versión estable y publicada (GitHub Pages). **No se trabaja directamente aquí.**
- `manual` — opcional, para cambios hechos a mano: renombrar imágenes de `imagenes/productos.img/`, ajustar textos finos o corregir lo que generó la IA.

## Ramas solo para las IA
Toda intervención de una IA va en su propia rama con el prefijo `ia/`:

```
ia/maquetacion-home
ia/catalogo-y-filtros
ia/badges-y-tarjetas
ia/fichas-de-producto
ia/carrito-y-cuenta
ia/accesibilidad-alt-title
ia/documentacion-pec6
```

- Una rama por tarea o componente (ver `PLAN.md`), nunca una rama genérica "cambios varios".
- El nombre describe qué hace la IA: por ejemplo `ia/catalogo-y-filtros` para separar joyería de accesorios y `ia/badges-y-tarjetas` para las etiquetas flotantes.
- Las imágenes nuevas y los renombrados (rosa, piedra rosa, amatistas) se tratan como trabajo manual y se documentan con el prefijo `manual:`.

## Flujo de trabajo
1. Crear la rama: `git checkout -b ia/badges-y-tarjetas`.
2. La IA genera o modifica el código solo en esa rama; explica qué cambia en cada archivo (`tienda.html`, `js/catalog-data.js`, `css/styles.css`…).
3. Revisar con la checklist de `SKILLS.md`: alt, textos de enlaces, semántica, contraste AA, filtros sin mezclar categorías y badges con sentido.
4. Comprobar en local: `node --check`, `node validate.js`, `py check_final.py` y `node functional_test.js`; si cambia el número de badges, actualizar el validador.
5. Probar en el navegador (escritorio y móvil) los 7 enlaces del menú, el buscador, las fichas por `?prod=` y el flujo de carrito/pedido/cuenta.
6. Si todo está bien: `git checkout main` y `git merge ia/badges-y-tarjetas`. Si no, corregir en la misma rama y volver a los pasos 3–5.

## Mensajes de commit
- Claros y en presente: `Ajusta badges y filtros del catálogo`, `Añade más destacados al inicio`.
- Marcar el origen del trabajo de IA: `ia: genera la página de cuenta y pedidos`, `ia: separa joyería y accesorios en los filtros`.
- Los cambios manuales se indican como `manual: renombra imágenes de amatista y cuarzo rosa` o `manual: corrige alt de los destacados`.
- Si una corrección viene del profesor o de una revisión, se añade al mensaje: `ia: revisa contraste AA del pie (review)`.

## Relación con los otros MD
- `PLAN.md` dice **qué** hay que hacer y en qué estado está.
- `SKILLS.md` dice **cómo** debe quedar el código antes de darlo por bueno.
- `AGENTS.md` dice **qué reglas** sigue la IA mientras trabaja.
- `README.md` (en la raíz) explica **para qué** sirve el proyecto, la herramienta usada, los prompts y la comparación con el proyecto manual.

> Objetivo: que cualquiera pueda ver en el historial qué partes vienen de la IA, en qué rama, qué se corrigió a mano y en qué momento se publicó.
