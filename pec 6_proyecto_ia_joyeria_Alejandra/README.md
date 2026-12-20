# PEC 6 — Proyecto con IA: Joyería Rubí

## 1. Descripción del proyecto

Web corporativa y catálogo de una joyería ficticia (**Joyería Rubí**) desarrollada a partir de los diseños exportados desde Figma. El proyecto es navegable, responsive y usa HTML5 semántico, CSS puro (Flexbox/Grid) y JavaScript sin dependencias.

**Enlace al diseño de Figma:** _[(https://www.figma.com/design/vyty7JKdIeqdUPjqbuk036/PEC-02.-Wireframes_Alejandra?node-id=1-2&p=f&t=VrR7RrMMBOU3Lz4L-0)]_. Las pantallas exportadas usadas como referencia se encuentran en `imagenes/prototipos.img/`.

### Páginas incluidas

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: hero, categorías, productos destacados vinculados a su ficha y carrito, colección y esencia |
| `tienda.html` | Catálogo completo con filtros por joyería/accesorios, tipo, material, piedra/color, colección/conjunto y precio, además de ordenación |
| `producto.html` | Ficha parametrizada por producto (`?prod=`): descripción, materiales, medidas, cuidados, talla según tipo de pieza y galería con una sola imagen cuando solo existe esa vista |
| `sobre-nosotros.html` | Historia, pilares, imágenes editoriales completas y CTA |
| `cuenta.html` | Perfil demo (incluida cuenta Google simulada), historial de pedidos, estados de envío y opción de marcar compras como entregadas |
| `contacto.html` | Centro de soporte, FAQ acordeón, envíos/devoluciones y formulario |
| `carrito.html` | Cesta vacía al empezar, artículos añadidos, cantidades, resumen y compra simulada en 3 pasos que crea un pedido real en `localStorage` |

### Estructura de archivos

```
/
├── index.html
├── tienda.html
├── producto.html
├── sobre-nosotros.html
├── contacto.html
├── carrito.html
├── cuenta.html
├── css/
│   ├── styles.css       (variables :root, reset, tipografía, header, footer, componentes)
│   └── responsive.css   (media queries para tablet y móvil)
├── js/
│   ├── catalog-data.js  (catálogo compartido por buscador y carrito)
│   └── main.js          (interacciones)
├── assets/
│   └── img/
│       ├── productos/   (joyería: anillos, collares, pendientes y pulseras)
│       ├── accesorios/  (pañuelos, cabello, bolsos y relojes)
│       ├── colecciones/ (imágenes editoriales y de historia)
│       └── ui/          (hero y recursos de interfaz)
├── imagenes/            (todas)
└── README.md
```
 

### Guía de estilos aplicada

Los valores están centralizados en `:root` dentro de `css/styles.css`:

- Burdeo principal `#9D0B0E`, burdeo secundario `#8C1B1D`, beish `#D2A79E`
- Fondo cabecera `#FFFBFA`, fondo general `#FFF8F6`, sección clara `#FFF4EE`
- Texto marrón `#674D3C`, panel oscuro `#2C2C2C`
- Pie de página `#EFE5DF`, con sombra superior y alineación común en las 7 páginas
- Titulares y logotipo: **Georgia**. Textos, botones y enlaces: **Inter** (Google Fonts)
- Cabecera fija con sombra suave, buscador global, acceso al carrito y a Mi cuenta; submenú hamburguesa en tablet y móvil

## 2. Herramientas de IA utilizadas

- **OpenCode** (agente de código) como herramienta principal de generación y revisión de código.
- Apoyo puntual de OCR de Windows para leer el texto de las imágenes exportadas de Figma y extraer la paleta de colores de la guía de estilos.

## 3. Prompts principales usados

1. _«Actúa como un desarrollador web frontend experto. Estoy realizando la PEC 6… Necesito desarrollar una web completa, navegable, responsive y con código limpio, partiendo de mis diseños de Figma exportados en imágenes.»_ (incluía la estructura de carpetas, las 5 páginas y los requisitos de la rúbrica).
2. _«Lee las imágenes de las páginas 1 a 5 y la guía de estilos y empieza con la maquetación de las páginas con HTML y CSS siguiendo el esquema enviado.»_
3. _«Desarrolla las 5 páginas completas: styles.css, responsive.css, main.js, HTML semántico y README con las secciones de la PEC 6.»_
4. _«Reanaliza todas las imágenes de `imagenes/productos.img`, clasifícalas por joya o accesorio y rehaz el catálogo y los filtros para que aparezcan todas una sola vez, con colección Floral Rubí, conjuntos y piedras/colores reales.»_

## 4. Qué partes ha generado la IA

- Estructura completa de carpetas y archivos del proyecto.
- `css/styles.css`: variables, reset, tipografía, cabecera, pie y componentes (botones, tarjetas, breadcrumb, pestañas, acordeón, formularios).
- `css/responsive.css`: breakpoints de tablet (1024 px) y móvil (640 px), menú hamburguesa.
- `js/main.js`: menú móvil, navegación activa, filtros combinados y búsqueda por `q`, galería y pestañas de producto, tallas por tipo de pieza, carrito real (`rubi-cart`), pedidos (`rubi-orders`), cuenta demo (`rubi-account`), compra simulada, validación de formularios y acordeón FAQ.
- Las 7 páginas HTML con cabecera/pie compartidos, enlaces entre sí y estado de navegación activo.
- Copia y renombrado de los recursos de imagen a `assets/img/`, incluido el logotipo SVG y las imágenes editoriales de historia.
- Este README (excepto los apartados que se indican para rellenar manualmente).

## 5. Cambios realizados manualmente

- Busqué, seleccioné y fui **renombrando una y otra vez todas las imágenes** de los productos y accesorios para que la IA entendiera bien qué era cada pieza (por ejemplo, diferenciar si "rosa" se refería a flor o a color, o cuándo una pieza llevaba cuarzo rosa, amatista o efecto nacarado).
- **Cambié a mano el texto en gris de las cards de los productos** (el que indica el tipo de producto a modo de etiqueta), porque la IA no acababa de escribirlo bien o lo dejaba inconsistente.
- **Recoloqué manualmente las imágenes que faltaban** y revisé los huecos que se quedaron vacíos cuando la herramienta se interrumpió a mitad de tarea.
- Aregle espacios en el footer (espacio de logo al texto porque no habia manera que lo haga la ia)
- Revisé los prototipos y el resultado en el navegador comparándolos con Figma para ir corrigiendo detalles visuales.

## 6. Comparación con el proyecto manual 

> _Espacio en blanco para completar después de la revisión._

- **¿Qué ha sido más rápido con IA?**  
  Levantar toda la estructura inicial de las páginas, el CSS base y crear el archivo de datos del catálogo con muchos productos en mucho menos tiempo del que me habría llevado hacerlo desde cero a mano.

- **¿Qué ha sido más difícil de controlar?**  
  Conseguir que entendiera bien los filtros y las categorías (al principio mezclaba joyas y accesorios o fallaba en la categoría de piezas sin piedra), además de la coherencia de las etiquetas en las cards. También fue muy difícil controlar cuando OpenCode se quedaba sin límite o se cortaba a mitad de un mensaje sin avisar, dejándome tareas a medias y huecos sin imágenes.

- **¿Qué partes del código he tenido que corregir?**  
  Tuve que corregir a mano el texto en gris/etiquetas de las cards de productos, recolocar las imágenes que se habían quedado sin ruta o habían desaparecido tras los cortes, y seguir reescribiendo los nombres de los archivos de imagen para que coincidieran correctamente con cada producto y filtro.

- **¿Qué resultado visual es más fiel al diseño de la PEC 3?**  
  Tanto el proyecto con IA como el proyecto manual se parecen mucho al diseño de Figma, porque le he dedicado bastante tiempo a los dos y he ido corrigiendo detalles una y otra vez hasta conseguir que se vieran fieles a la idea original.

- **¿Qué he aprendido al comparar ambos procesos?**  
  Que los dos tienen dificultades distintas: en el proyecto manual necesitas controlar tú todas las habilidades técnicas para que todo funcione y quede bien, pero en el de IA también necesitas mucha paciencia, saber plantear y explicar exactamente lo que necesitas y revisar cada detalle para intervenir a mano cuando no lo hace bien o se deja cosas a medias. Lo que menos me ha gustado de trabajar con IA es que le das una orden, no te avisa de si te vas a quedar sin mensajes y te deja la tarea incompleta.
