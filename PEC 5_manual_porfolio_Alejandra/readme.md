# Alejandra Design – Portfolio UX/UI

## 1. Descripción del proyecto

Este proyecto consiste en el diseño y desarrollo de mi portfolio personal como diseñadora UX/UI. Parte de una propuesta visual realizada previamente en Figma, que posteriormente he trasladado a una página web utilizando HTML, CSS y JavaScript.

El objetivo del portfolio es presentar mi perfil profesional, mostrar una selección de proyectos y dar a conocer mi formación, habilidades y metodología de trabajo.

A lo largo de las diferentes entregas he ido construyendo y mejorando la web, trabajando tanto en su diseño visual como en su estructura, navegación, adaptación responsive e interactividad.

En esta PEC 5 me he centrado especialmente en incorporar nuevas funcionalidades con JavaScript, completar elementos que estaban pendientes de la PEC 4 y mejorar la experiencia de navegación.

## 2. Páginas desarrolladas

El portfolio está formado por cinco páginas principales:

### Inicio (`index.html`)

Página principal del portfolio. Incluye mi presentación, una introducción a mi perfil como diseñadora UX/UI, una selección de proyectos, los servicios que ofrezco y mi metodología de trabajo.

### Proyectos (`proyectos.html`)

Presenta una selección de trabajos relacionados con el diseño digital. Los proyectos se organizan mediante tarjetas visuales con imágenes, títulos y pequeñas descripciones, desde las que se puede acceder a sus páginas de detalle.

### Detalle del proyecto Pagio (`proyectospagio.html`)

Desarrolla el proyecto Pagio, una aplicación móvil para el registro y seguimiento de lecturas. Recoge el planteamiento del proyecto, el reto, la investigación, la arquitectura de la información y la solución final.

### Sobre mí (`sobremi.html`)

Incluye una presentación personal, mi formación, habilidades y las diferentes herramientas y áreas en las que he adquirido conocimientos.

### Contacto (`contacto.html`)

Página destinada a facilitar el contacto para posibles proyectos y colaboraciones. Incluye mis datos de contacto y un formulario para enviar consultas.

## 3. Interacciones añadidas con JavaScript

En esta entrega he incorporado diferentes interacciones utilizando JavaScript, trabajando con eventos, selectores y manipulación del DOM.

El código se encuentra en un archivo externo (`js/main.js`), separado de la estructura HTML para facilitar su organización y mantenimiento.

### 3.1 Pantalla de carga animada

**Página:** Inicio.

Al entrar en la página principal aparece una pantalla de carga con una animación del logotipo. El trazo se va dibujando progresivamente, mostrando mi nombre poco a poco y un contador que avanza hasta completar la animación.

Para realizarla he utilizado JavaScript junto con `requestAnimationFrame` y la manipulación de atributos y estilos.

### 3.2 Efecto de scroll vertical

**Páginas:** Inicio y Sobre mí.

Al desplazarse por las secciones de la página se genera un efecto visual de superposición. La sección anterior se difumina y reduce ligeramente su tamaño a medida que aparece la siguiente.

La interacción responde al desplazamiento del usuario y utiliza cálculos de posición para modificar progresivamente la apariencia de los elementos.

### 3.3 Aparición de tarjetas al entrar en pantalla y se elevan

**Páginas:** Inicio, Proyectos y Sobre mí.

Las tarjetas aparecen con un movimiento de elevación cuando entran en la zona visible de la pantalla.

Para ello se utiliza `IntersectionObserver`, que detecta cuándo los elementos aparecen en el área visible y añade una clase CSS que activa la animación.

### 3.4 Transiciones entre páginas horizontal

**Páginas:** Inicio (boton ver todos los proyectos---> todos los Proyectos ---> y detalle de Pagio.)

He añadido transiciones visuales para hacer más fluido el paso de una página a otra.

En algunos enlaces se utiliza un desplazamiento horizontal, mientras que al acceder al detalle de Pagio aparecen bloques de colores que cubren la pantalla y dan paso a la nueva página.

Para controlar estas transiciones se utilizan eventos de clic, `sessionStorage` y clases CSS.

### 3.5 Efecto máquina de escribir

**Páginas:** Inicio, Proyectos, Sobre mí y Contacto.

Los titulares aparecen letra a letra, simulando el efecto de una máquina de escribir. El texto se va mostrando de forma progresiva para introducir visualmente cada sección.

### 3.6 Botones magnéticos

**Páginas:** Diferentes secciones del portfolio.

Los botones reaccionan al movimiento del ratón cuando este se aproxima a ellos. Se desplazan ligeramente hacia el cursor y vuelven a su posición cuando el ratón se aleja.

El efecto se aplica en dispositivos que utilizan ratón y se desactiva cuando el usuario tiene configurada la reducción de movimiento.

### 3.7Lightbox para ampliar imágenes

**Página:** Detalle del proyecto Pagio.

Al pulsar sobre las imágenes de la galería de resultado final se abre una ventana superpuesta que permite visualizar la imagen ampliada.

Se puede cerrar mediante el botón de cierre, pulsando sobre el fondo o utilizando la tecla Escape.

Esta interacción permite consultar las imágenes con mayor detalle sin abandonar la página del proyecto.

## 4. Menú responsive y navegación

Todas las páginas comparten una cabecera con navegación común.

Para adaptar el menú a dispositivos de menor tamaño he incorporado un menú hamburguesa que permite mostrar y ocultar los enlaces de navegación.

Su funcionamiento se basa en un checkbox y etiquetas HTML, utilizando CSS para controlar la apertura y el cierre del menú.&#x20;

## 5. Adaptación responsive

Durante esta entrega he continuado trabajando en la adaptación de la web a diferentes tamaños de pantalla mediante media queries.

Se han realizado ajustes para tablet, especialmente en el breakpoint de 900 px, y para tamaños de pantalla más pequeños.

Los cambios incluyen la adaptación de columnas, tarjetas, imágenes, tamaños de texto, márgenes y espacios entre secciones, con el objetivo de mantener la identidad visual del portfolio en los distintos dispositivos.

La adaptación responsive de todas las páginas se terminará de revisar y ajustar en la entrega final del proyectoya que faltan formatos y hay cosas que fallan.

## 6. Bloques de la PEC 4 completados en esta entrega

Partiendo de la estructura y maquetación desarrolladas en la PEC 4, en esta entrega he continuado completando y mejorando diferentes aspectos del proyecto:

- **Interactividad:** incorporación de nuevas funcionalidades mediante JavaScript para enriquecer la navegación y la experiencia de usuario.
- **Animaciones y transiciones:** desarrollo de efectos visuales para la entrada de elementos, los titulares y los cambios entre páginas.
- **Visualización de imágenes:** incorporación de un Lightbox para ampliar las imágenes de la galería del proyecto Pagio.
- **Adaptación a tablet y mejorado un poco en móvil:** continuación del trabajo responsive mediante media queries y ajustes en los diferentes componentes.
- **Organización del código:** revisión y optimización de JavaScript, agrupando las funcionalidades y utilizando nombres descriptivos para facilitar su lectura y mantenimiento.

## 7. Organización y estructura del proyecto

Para facilitar el mantenimiento del proyecto, los archivos están separados según su función:

- **HTML:** contiene la estructura y el contenido de cada página.
- **CSS:** recoge los estilos generales, los componentes compartidos, los estilos específicos y las adaptaciones responsive.
- **JavaScript:** contiene las interacciones y animaciones de la web en un archivo externo.

La estructura de archivos es la siguiente:

```text
PEC 5_manual_porfolio_Alejandra/
│
├── index.html
├── proyectos.html
├── proyectospagio.html
├── sobremi.html
├── contacto.html
│
├── css/
│   └── main.css
│
├── js/
│   └── main.js
│
├── imagenes/
│   ├── logos
│   ├── fotografías
│   └── imágenes de los proyectos
│
└── README.md
```

## 8. Diagrama de navegación

El siguiente diagrama representa la estructura principal del portfolio y las conexiones entre sus páginas.

```mermaid
flowchart TD
    A[Inicio] --> B[Proyectos]
    A --> C[Sobre mí]
    A --> D[Contacto]

    B --> E[Detalle del proyecto Pagio]

    E --> B
    E --> D

    C --> D
    C --> B

    D --> A
```

## 9. Trabajo pendiente para la entrega final del proyecto

De cara a la entrega final del portfolio, prevista para el 3 de enero, quedan por completar algunos aspectos de maquetación y revisión general:

- **Páginas de detalle de proyectos:** maquetar el resto de páginas correspondientes a los proyectos del portfolio, siguiendo la línea visual y la estructura desarrollada para Pagio.
- **Responsive:** terminar de adaptar y revisar todas las páginas para asegurar su correcto funcionamiento en escritorio, tablet y móvil.
- **Revisión final:** comprobar la navegación entre páginas, los enlaces, las imágenes, las interacciones y los posibles detalles de maquetación para dejar el proyecto completo y funcional.

## 10. Referencias y enlaces

**Diseño original en Figma:** [ [https://www.figma.com/design/vyty7JKdIeqdUPjqbuk036/PEC-02.-Wireframes_Alejandra?node-id=1-2&t=aCp9IKXXLeLLVgYG-1](https://www.figma.com/design/vyty7JKdIeqdUPjqbuk036/PEC-02.-Wireframes_Alejandra?node-id=1-2\&t=aCp9IKXXLeLLVgYG-1) ]

**Repositorio en GitHub:** [Añadir enlace al repositorio de GitHub]
