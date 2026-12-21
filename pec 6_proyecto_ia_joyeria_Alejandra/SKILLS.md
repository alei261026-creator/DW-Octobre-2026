# SKILLS.md — Correcciones obligatorias · Joyería Rubí (PEC 6)

Lista de comprobaciones que **todo** el código generado (por OpenCode o a mano) debe cumplir antes de darlo por bueno. Es la "checklist de calidad" del proyecto: si algo no la pasa, se corrige. Se basa en la plantilla del profesor (`imagenes/prototipos.img/archivos_md_referencia/SKILLS.md`) y se adapta a las 7 páginas de la joyería, al catálogo de 115 productos y al carrito de demostración.

## Accesibilidad
- Todas las imágenes de producto llevan un `alt` descriptivo y coherente con su nombre y material, por ejemplo `alt="Anillo Floral Rosa"` o `alt="Pendientes de oro con luna, zafiro y diamantes"`. Las imágenes decorativas usan `alt=""` y los iconos internos se ocultan con `aria-hidden="true"`.
- Los botones de icono de la cabecera (buscar, carrito y Mi cuenta) incluyen `aria-label`; los enlaces tienen texto significativo (`Ver detalles`, `Añadir al carrito`, `Mi cuenta y pedidos`) y nunca se usa un `<div onclick>` como botón.
- Todos los botones son `<button type="button">`; los que cambian un estado (filtros, pestañas, talla) mantienen un estado accesible y no dependen solo del color.
- El foco es visible en todos los controles (`:focus-visible` con el burdeo `#9D0B0E`) y el orden de tabulación sigue el orden visual, también con el menú hamburguesa abierto y con el diálogo de búsqueda activo.
- Contraste AA: el texto marrón `#674D3C` y el burdeo `#9D0B0E` se usan sobre fondos claros (`#FFFBFA`, `#FFF8F6`, `#FFF4EE`); sobre el panel oscuro `#2C2C2C` se aclara el texto antes de usarlo.
- Cada campo tiene `<label>` asociado: newsletter del pie, formulario de contacto, datos de `cuenta.html` y campos opcionales del checkout (`checkout-name`, `checkout-email`, `checkout-address`).
- Los avisos dinámicos (contador del carrito, resultado de filtros, confirmación de pedido) usan `aria-live="polite"` y no se comunican solo con un cambio de color.
- El selector de talla de los artículos sin talla aparece desactivado en gris con texto "No aplicable", sin dejar un control que parezca editable.

## HTML semántico
- Usar `header`, `nav`, `main`, `section`, `article`, `aside` y `footer` según corresponda en las 7 páginas (`index`, `tienda`, `producto`, `sobre-nosotros`, `contacto`, `carrito` y `cuenta`).
- Un único `<h1>` por página y jerarquía `h1 → h2 → h3` sin saltos: en el inicio el `h1` es el hero, en la tienda el título del catálogo y en la ficha el nombre del producto parametrizado por `?prod=`.
- `<html lang="es">`, `<meta charset="UTF-8">` y `<meta name="viewport">` presentes en todas las páginas.
- Cabecera y pie compartidos; el menú principal contiene solo `Joyería`, `Accesorios`, `Sobre nosotros` y `Ayuda`. El acceso a `Inicio` se hace desde el logotipo, no desde el menú.
- El enlace `Joyería` debe llevar a `tienda.html?cat=joyas` para que el filtro no muestre también accesorios; la ruta activa se marca con `aria-current="page"`.
- Las tarjetas de producto son `<article>` con título, imagen, precio y acciones; los badges flotantes son etiquetas complementarias, no sustituyen al texto visible.

## CSS
- Colores, tipografías, radios y transiciones centralizados en `:root` de `css/styles.css`: paleta burdeo/rosado/marrón, Georgia para titulares e Inter para la interfaz. Nada de valores "mágicos" repetidos.
- Sin estilos en línea, salvo las variables puntuales de encuadre de imagen (`--fx` / `--fy`) que aún están pendientes de migrar a clases.
- Maquetación solo con Flexbox y Grid; `css/responsive.css` cubre escritorio, tablet (1024 px) y móvil (640 px), incluido el menú hamburguesa.
- Nomenclatura BEM con criterio coherente: `product-card__title`, `product-card__actions`, `badge--floral`, `order-step is-current`, `btn--mini`.
- Espaciados consistentes: mismo interlineado en los bloques de texto, botones de card con la misma altura y separación, y una sola escala de márgenes en el pie (logo, texto descriptivo, menús, legal y copyright).
- El pie lleva sombra superior detrás del contenido, sin meterse en los textos, y más espacio entre el logotipo y la frase "Joyería artesanal y accesorios de autor…".
- El hueco de imagen de la ficha se mantiene contenido para no ampliar en exceso las fotos de menor resolución, sin romper el formato de la galería.

## Rendimiento
- Imágenes en `assets/img/` con `loading="lazy"` en tarjetas y secciones secundarias; solo la imagen principal visible en la carga inicial se carga de forma inmediata.
- El inventario real está en `imagenes/productos.img/` y las copias publicadas en `assets/img/`; cada nombre de archivo debe corresponder a un producto único del catálogo.
- Sin dependencias externas: solo HTML, CSS y JavaScript nativo. Google Fonts (Georgia e Inter) es la única carga remota permitida.
- `js/catalog-data.js` y `js/main.js` se cargan con `defer` para no bloquear el renderizado; ningún script lleva lógica dentro de atributos HTML.
- No se generan archivos innecesarios: las pruebas y los scripts de validación viven fuera del proyecto y no se publican con la web.

## Validación
- Comprobar que los filtros no mezclan categorías: en **Joyería** no deben aparecer bolsos, pañuelos, charms ni relojes; en **Accesorios** no deben aparecer anillos, collares ni conjuntos de joyería. Las piezas compartidas (por ejemplo cabello) tienen su propia categoría de filtro.
- El filtro "Todo" respeta el modo activo: muestra todas las joyas dentro de Joyería y todos los accesorios dentro de Accesorios, nunca el conjunto completo.
- Diferenciar "Sin piedra" de "Otros materiales": oro, plata, nácar, cuarzo rosa, amatista, perlas decorativas y efecto perlado no son piedras preciosas, por lo que no deben caer en el mismo filtro que rubí, zafiro, esmeralda o diamante.
- Revisar las etiquetas flotantes: no todas las cards necesitan badge; los fondos son coherentes con la paleta y el rojo se reserva para colección Floral, packs, novedades y productos especiales.
- Revisar que cada `producto.html?prod=...` apunte a un ID real del catálogo y que cada imagen referenciada exista en `assets/img/`.
- Comprobar el carrito: `rubi-cart` guarda artículos y cantidades, `rubi-cart-count` solo deriva el contador, y después de la compra simulada se crea el pedido en `rubi-orders` y se vacía la cesta. `rubi-account` solo guarda la cuenta demo.
- Pasar el validador W3C de HTML y CSS sin errores y dejar la consola del navegador sin errores de JavaScript.
- Comprobaciones locales usadas en el proyecto: `node --check js/main.js`, `node --check js/catalog-data.js`, `node validate.js`, `py check_final.py` y `node functional_test.js`. Si cambia el número de badges o de botones, actualizar también el validador correspondiente.

> Antes de fusionar una rama de IA (ver `GIT.md`), repasar esta lista. La IA corrige lo que no cumple; el alumno verifica el resultado en el navegador y lo compara con los prototipos exportados de Figma.
