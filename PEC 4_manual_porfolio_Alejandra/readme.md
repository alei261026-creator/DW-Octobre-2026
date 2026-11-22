# Alejandra Design – Portfolio UX/UI

## 1. Descripción del proyecto

Este proyecto consiste en la maquetación y desarrollo de mi portfolio personal de diseño UX/UI, partiendo del diseño visual realizado previamente en Figma para la PEC 3.

El objetivo ha sido trasladar el diseño a una estructura web mediante HTML y CSS, intentando mantener la identidad visual, la organización de los contenidos y la jerarquía de los diferentes elementos.

El portfolio está pensado como una presentación de mi perfil creativo, mi formación y algunos de los proyectos que he desarrollado durante mi aprendizaje en diseño UX/UI y otras áreas relacionadas con el diseño digital.

## 2. Páginas desarrolladas

He maquetado las cinco páginas que forman parte del diseño original:

### Inicio (`index.html`)

Es la página principal del portfolio. Incluye una presentación inicial, una breve introducción sobre mi perfil como diseñadora UX/UI, una selección de proyectos destacados y diferentes apartados donde explico mi metodología y mi forma de trabajar.

### Proyectos (`proyectos.html`)

Presenta una selección de los trabajos que he realizado. Los proyectos se organizan mediante tarjetas visuales que incluyen imágenes, títulos y pequeñas descripciones. Desde esta página se puede acceder a la información más detallada del proyecto que en este caso solo se ha desarrollado PAGIO.

### Detalle del proyecto (`detalle-proyecto.html`)

Esta página desarrolla uno de los proyectos principales del portfolio: **Pagio, una aplicación móvil para el registro y seguimiento de lecturas**.

Se explica el planteamiento inicial, el reto, la investigación, los objetivos, el proceso de diseño y la solución final, acompañando los contenidos con imágenes del proyecto y de sus diferentes pantallas.

### Sobre mí (`sobre-mi.html`)

Incluye una presentación personal, mi formación y las diferentes áreas en las que he ido adquiriendo conocimientos. También recoge algunas de las herramientas y habilidades que utilizo en mi proceso creativo.

### Contacto (`contacto.html`)

Es la página destinada a facilitar el contacto. Incluye una breve presentación, mis datos de contacto y un formulario para plantear posibles proyectos o colaboraciones.

## 3. Componentes reutilizables

Durante la maquetación he intentado mantener una estructura común entre las diferentes páginas para evitar repetir innecesariamente los estilos y conseguir una navegación coherente.

Los principales componentes reutilizables son:

- **Cabecera y navegación:** aparece en todas las páginas y mantiene el mismo diseño, logotipo y enlaces de navegación.
- **Footer:** se repite al final de las páginas e incluye los enlaces principales y la información de contacto.
- **Tarjetas de proyectos:** mantienen una estructura visual común para presentar los diferentes trabajos.
- **Marcos de fotografías:** se utilizan para mostrar las imágenes personales manteniendo el mismo tratamiento visual, con bordes redondeados y sombras.
- **Tarjetas numeradas:** se utilizan en la página Sobre mí para organizar los diferentes apartados de formación.

También he organizado los estilos mediante clases para poder reutilizar propiedades y mantener una estructura más ordenada como class="titulo__seccion".

## 4. Cambios respecto al diseño de Figma

Durante el paso del diseño a HTML y CSS he mantenido la estética general del Figma, aunque he realizado algunos ajustes para adaptar determinados elementos a la maquetación web.

Los principales cambios han sido:

- **Tipografía decorativa:** he sustituido la tipografía Against del diseño inicial por Elsie Swash Caps, que utilizo como tipografía decorativa en el resto del portfolio.
- **Titular de la página Sobre mí:** para el nombre «Alejandra» he utilizado Elsie Swash Caps en lugar de Bodoni Moda, manteniendo así una mayor coherencia con la identidad tipográfica de la web.
- **Colores:** he conservado la paleta original de Figma, utilizando principalmente los mismos tonos azules, rosas y fondos claros, aunque con pequeñas variaciones de tonalidad para adaptarlos mejor al resultado en pantalla.
- **Tarjetas de proyectos:** he añadido sombras para darles más profundidad y conseguir que destaquen sobre el fondo.
- **Fotografías:** he incorporado sombras detrás de los marcos de las imágenes para reforzar el efecto de profundidad y separarlas visualmente del resto del contenido.
- **Sección «Cómo lo hago» de Inicio:** he modificado la alineación de las tarjetas de contenido, pasando de una justificación hacia la izquierda a una distribución centrada para conseguir una composición más equilibrada.

En general, los cambios han sido principalmente visuales y de adaptación, intentando conservar la identidad y la intención del diseño original.

## 5. Organización del proyecto

Los archivos se han organizado separando las páginas HTML, las hojas de estilo y los recursos visuales para facilitar su localización y mantenimiento.

La estructura general es la siguiente:

```text
Alejandra-Design/
│
├── index.html
├── proyectos.html
├── detalle-proyecto.html
├── sobre-mi.html
├── contacto.html
│
├── css/
│   └── main.css
│
├── imagenes/
│   ├── logo_porfolio.png
│   ├── fotografías
│   └── imágenes de los proyectos
│
└── README.md
```

Los estilos se encuentran centralizados en `main.css`, donde se organizan las propiedades generales, los componentes compartidos y los estilos específicos de cada página.



## 6. Diagrama de navegación

El siguiente diagrama representa la estructura de las páginas y las principales conexiones entre ellas.

```mermaid
flowchart TD
    A[Inicio] --> B[Proyectos]
    A --> C[Sobre mí]
    A --> D[Contacto]

    B --> E[Detalle del proyecto]

    E --> B
    E --> D

    B --> C
    B --> D

    C --> D
    C --> B

    D --> A
```

La cabecera permite navegar entre las páginas principales desde cualquier apartado del portfolio. Además, las tarjetas de proyectos permiten acceder a sus páginas de detalle.

## 8. Referencia del diseño original

El diseño utilizado como punto de partida para esta maquetación corresponde a la PEC 3, realizado previamente en Figma.

**Enlace al diseño de Figma:** [Añadir aquí el enlace a tu archivo de Figma]
<img ![imgagen genral](<Captura de pantalla 2026-11-22 220658-1.png>)>
<img ![alt text](<Contacto - Diseño Exploratorio v2.png>) ![alt text](<sobre mi.png>) ![alt text](<Detalle Proyecto.png>) ![alt text](Proyectos.png) ![alt text](<inicio (4).png>)>
**Repositorio del proyecto:** [Añadir aquí el enlace al repositorio de GitHub]

