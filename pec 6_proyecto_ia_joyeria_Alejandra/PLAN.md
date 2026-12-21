# PLAN.md — Estado del proyecto · Joyería Rubí (PEC 6)

Seguimiento de las acciones que se van trabajando. Estado: ✅ hecho · 🔄 en curso · ⬜ pendiente. Se mantiene el formato de la plantilla del profesor (`imagenes/prototipos.img/archivos_md_referencia/PLAN.md`) y se aplica al trabajo real de esta joyería.

## Objetivo
Web **frontend** (HTML + CSS + JavaScript nativo) construida con apoyo de **OpenCode** a partir del diseño de Figma de la PEC 3, con la misma temática que el proyecto manual para poder compararlos. El resultado es una tienda corporativa de Joyería Rubí: catálogo, fichas de producto, carrito y cuenta de demostración, publicable como pieza de portafolio. Sin backend, CMS, frameworks ni librerías externas.

## Estructura y diseño
- ✅ Importar los prototipos y la guía de estilo desde `imagenes/prototipos.img/` (página 1, sección "Más que joyas", como referencia del inicio y del buscador).
- ✅ Definir el mapa de 7 páginas (`index`, `tienda`, `producto`, `sobre-nosotros`, `contacto`, `carrito`, `cuenta`) con cabecera y pie compartidos y sin `Inicio` en el menú.
- ✅ Inventariar `imagenes/productos.img/` y publicar las fotos en `assets/img/`: 115 productos únicos, 58 joyas y 57 accesorios.
- ✅ Categorías definidas: anillos, collares, pendientes, pulseras y conjuntos como joyas; bolsos, pañuelos, cabello, relojes y charms como accesorios (cabello sirve de categoría compartida).
- ✅ Aplicar la paleta `#9D0B0E / #8C1B1D / #D2A79E / #FFFBFA / #FFF8F6 / #FFF4EE / #674D3C / #2C2C2C` y las tipografías Georgia / Inter.
- ✅ HTML semántico de todas las páginas (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) con un solo `h1` por página.

## Maquetación (CSS)
- ✅ Variables de color, tipografía, radios y transiciones en `:root` de `css/styles.css`, sin estilos en línea salvo las variables `--fx` / `--fy` de encuadre.
- ✅ Layout responsive con Flexbox y Grid en escritorio, tablet (1024 px) y móvil (640 px), con menú hamburguesa en `css/responsive.css`.
- ✅ Unificar interlineados, espaciado del pie, altura de los botones de las tarjetas y separación entre los botones `Añadir al carrito` y `Ver detalles`.
- ✅ Ordenar los botones de las cards con `Añadir al carrito` arriba y `Ver detalles` abajo, con botones más estrechos.
- ✅ Dar más espacio entre el logotipo del pie y el texto "Joyería artesanal y accesorios de autor…" y colocar la sombra superior detrás del contenido.
- 🔄 Reducir el hueco de imagen de la ficha de producto para mejorar la nitidez de las fotos más pequeñas, sin romper el formato de la galería.
- 🔄 Revisar el contraste AA en el panel oscuro del pie y en los badges sobre fondos rosados.

## Interacción (JavaScript nativo)
- ✅ Menú hamburguesa accesible, navegación activa, buscador global y filtros combinados (joyería/accesorios, tipo, material, piedra/color, colección y precio) con ordenación.
- ✅ Ficha parametrizada por `?prod=` con galería, pestañas, tallas según el tipo (anillos 14–19, collares 40/45/50 cm, pulseras 16–19 cm, relojes S/M/L) y selector desactivado en gris para el resto.
- ✅ Carrito funcional (`rubi-cart`), checkout simulado en 3 pasos, pedidos (`rubi-orders`) y cuenta demo (`rubi-account`) con seguimiento desde `cuenta.html?pedido=ID`.
- ✅ Enlace de búsqueda a `tienda.html?q=...` y de producto a `producto.html?prod=...`.
- 🔄 Corregir los 7 enlaces de la navegación que apuntan a `tienda.html` sin query para que `Joyería` abra `tienda.html?cat=joyas` y no muestre accesorios.
- 🔄 Hacer que "Todo" respete el modo: todas las joyas dentro de Joyería y todos los accesorios dentro de Accesorios; impedir bolsos y pañuelos en joyería salvo la categoría compartida.
- 🔄 Separar el filtro "Sin piedra" de "Otros materiales" (nácar, perlas, cuarzo rosa, amatista, efecto perlado).
- 🔄 Revisar las sugerencias compactas del buscador para que muestren las mismas categorías resumidas del inicio.

## Contenidos
- ✅ Descripciones, materiales, medidas y cuidados generados para los 115 productos en `js/catalog-data.js` y mostrados en las pestañas de la ficha.
- ✅ Nombres y rutas de imagen revisados contra `imagenes/productos.img/`.
- 🔄 Rediseñar los badges flotantes: menos etiquetas, texto con sentido, fondos coherentes y rojo solo para colección Floral, packs, novedades y productos especiales; actualizar `check_final.py` si cambia el total de badges.
- 🔄 Reperfilar las fichas con el contexto real del nombre de imagen: rosa/cuarzo rosa, amatistas, efecto nacarado y piezas con dos elementos principales.
- 🔄 Añadir más tarjetas de producto en el inicio y resumir "Compra por categoría" siguiendo la página 1 del prototipo.
- ✅ Documentación de apoyo en `archivos_md/` (SKILLS, AGENTS, PLAN y GIT) y README en la raíz con herramientas, prompts, cambios manuales y comparación.

## Calidad y publicación
- ✅ `node --check js/main.js` y `node --check js/catalog-data.js` sin errores de sintaxis.
- ✅ `node validate.js`: páginas, CSS, assets, anclas y etiquetas HTML balanceadas.
- ✅ `py check_final.py`: 115 tarjetas, badges y botones de añadir; `node functional_test.js`: carrito, pedidos y cuenta.
- ✅ Revisión manual en navegador de escritorio y móvil de las 7 páginas y de los flujos de compra y cuenta.
- 🔄 Volver a pasar todas las comprobaciones después de la última tanda de cambios (badges, filtros, fichas, inicio y buscador).
- ⬜ Pasar el validador W3C de HTML y CSS sin errores y revisar la consola del navegador.
- ⬜ Publicar en GitHub Pages y anotar la URL pública en el README, sustituyendo el placeholder de Figma solo donde corresponda.
- ✅ Escribir en el README la comparación con el proyecto manual y aclarar qué generó OpenCode y qué se corrigió a mano.

## Decisiones
- Solo frontend: sin backend, CMS, frameworks ni librerías externas; Google Fonts es la única carga remota.
- IA usada como apoyo (OpenCode); todo el código revisado, corregido y probado manualmente.
- El inventario de imágenes y los prototipos mandan sobre los nombres generados por la IA.
- Joyería y accesorios se filtran por separado; las piezas compartidas tienen categoría propia.
- Auth, pago y Google son demostraciones: no se envían datos reales.
- El README conserva el texto `_[añadir aquí el enlace público al archivo de Figma]_` y los apartados 5 y 6 sin rellenar.
- Cada intervención de la IA se hace en una rama `ia/` y se revisa con `SKILLS.md` antes de integrarla en `main`.
