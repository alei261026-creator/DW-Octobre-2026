# AGENTS.md — Agentes de IA del proyecto · Joyería Rubí (PEC 6)

Contexto y reglas que se dan a OpenCode y a cualquier asistente de IA para que trabaje en esta web de forma coherente. Sirve para que una herramienta de código, un chat u otra IA generen código alineado con el proyecto, sin inventar nada que no esté previsto. Se adapta la plantilla del profesor (`imagenes/prototipos.img/archivos_md_referencia/AGENTS.md`) a este trabajo concreto.

## Proyecto
Web **frontend** de una joyería ficticia, **Joyería Rubí**, basada en los prototipos exportados desde Figma (`imagenes/prototipos.img/`) y en el inventario real de fotografías (`imagenes/productos.img/`). Es la versión con IA de la PEC 6, con la misma temática que el proyecto manual para poder compararlos.

Multipágina estática de 7 páginas:

| Archivo | Función principal |
|---|---|
| `index.html` | Inicio: hero, compra por categoría, destacados, colección y esencia. |
| `tienda.html` | Catálogo de 115 productos con filtros, ordenación y badges flotantes. |
| `producto.html` | Ficha parametrizada por `?prod=`: galería, pestañas, materiales, medidas, cuidados y talla. |
| `sobre-nosotros.html` | Historia, valores y taller de la joyería. |
| `contacto.html` | Formulario de contacto y datos de la tienda. |
| `carrito.html` | Cesta editable y checkout simulado en 3 pasos. |
| `cuenta.html` | Cuenta demo, pedidos y seguimiento de estado por `?pedido=ID`. |

La paleta y las tipografías vienen del diseño: burdeo `#9D0B0E` / `#8C1B1D`, rosa `#D2A79E`, fondos `#FFFBFA` / `#FFF8F6` / `#FFF4EE`, marrón `#674D3C` y oscuro `#2C2C2C`; Georgia para titulares e Inter para interfaz.

## Stack y restricciones
- **Solo frontend:** HTML5 semántico, CSS3 puro (Flexbox y Grid, sin Sass en la entrega) y JavaScript **nativo**.
- **Prohibido:** backend, CMS, frameworks (React, Vue…) y librerías externas (jQuery, Bootstrap…). Tampoco se añaden paquetes npm ni servicios de pago reales.
- Nomenclatura de archivos y carpetas en `kebab-case`, minúsculas, sin acentos ni espacios.
- Clases CSS con criterio BEM (`bloque__elemento--modificador`) y variables centralizadas en `:root`.
- JavaScript en archivos externos (`js/catalog-data.js`, `js/main.js`) cargados con `defer`; nada de atributos `onclick` ni scripts en línea.
- Los estados del usuario viven en `localStorage`: `rubi-cart`, `rubi-cart-count`, `rubi-orders` y `rubi-account`. No hay servidor ni envío de datos personales.
- La compra, el acceso con Google y el seguimiento de pedidos son **demostraciones**: no pedir datos bancarios, no simular cobros reales y no prometer envíos.
- El README mantiene el texto exacto `_[añadir aquí el enlace público al archivo de Figma]_` y los apartados 5 y 6 con el contenido previsto por el profesor.

## Agentes / roles configurados
| Rol | Responsabilidad | Reglas |
|---|---|---|
| **Maquetador** | Genera el HTML semántico y el CSS de las 7 páginas a partir de los prototipos. | Cabecera y pie idénticos, sin estilos en línea, responsive con `css/responsive.css`. |
| **Datos y catálogo** | Mantiene `js/catalog-data.js` (115 productos) y los textos de `producto.html`. | Un producto por imagen real; nombres, materiales, medidas y cuidados coherentes con el archivo de foto. |
| **Interacción** | Implementa menú, buscador, filtros, tallas, carrito, checkout y cuenta. | JS nativo y comentado; estados solo en `localStorage`; sin librerías. |
| **Revisor de accesibilidad** | Aplica la checklist de `SKILLS.md` después de cada cambio. | `alt` descriptivo, `aria-label`, foco visible, contraste AA y `<label>` en formularios. |
| **Documentación** | Actualiza `README.md` y los MD de `archivos_md/`. | Explica herramienta, prompts, partes generadas, cambios manuales y comparación con el proyecto manual. |

## Reglas para la IA
- Proponer cambios pequeños y explicar qué hace cada uno; no rehacer de golpe una página completa sin revisar antes qué ya funciona.
- No inventar páginas, secciones ni componentes fuera de lo definido en `PLAN.md`.
- Seguir siempre la checklist de `SKILLS.md` (alt, textos de enlaces, semántica, contraste, validación).
- Trabajar en las ramas indicadas en `GIT.md`, nunca directamente en `main`.
- **La fuente de verdad son las imágenes y los prototipos**: si un archivo se llama `rosa`, habla de color o flor; si dice `piedra rosa`, es cuarzo rosa u otra piedra rosa; dos elementos en el nombre indican los materiales principales. Las piezas de amatista y las imágenes nuevas deben incorporarse con su nombre real.
- **No mezclar joyería y accesorios**: anillos, collares, pendientes, pulseras y conjuntos son joyas; bolsos, pañuelos, relojes y charms son accesorios. Las piezas que puedan ir en los dos ámbitos (por ejemplo cabello) deben tener una categoría de filtro explícita.
- Diferenciar "sin piedra" de "con otros materiales": perlas decorativas, nácar, cuarzo rosa, amatista y efecto perlado no son piedras preciosas.
- Las etiquetas flotantes de las cards deben tener texto con sentido y fondo coherente; el rojo se reserva para colección Floral, packs, novedades y productos especiales. No hace falta badge en todas las tarjetas.
- Si se cambia el número de badges, de botones o de enlaces, actualizar también los scripts de validación para que las comprobaciones sigan siendo útiles.
- Mantener el carrito, los pedidos y la cuenta como demo; no añadir pago, envío de correos ni formularios que recojan datos reales.
- En el inicio, la sección "Compra por categoría" debe ser resumida y esas mismas categorías aparecen como sugerencias compactas en el buscador, inspiradas en la página 1 del prototipo ("Más que joyas").
- Todo lo generado debe poder revisarse en el navegador, pasar las comprobaciones locales y publicarse como pieza de portafolio.
