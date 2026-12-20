/* ==========================================================
   PANTALLA DE CARGA · INICIO
   ========================================================== */

// Busco la pantalla de carga. Solo existe en la página de Inicio.
const carga = document.querySelector(".carga");

if (carga) {

    // Compruebo si la animación ya se ha visto en esta pestaña.
    if (sessionStorage.getItem("cargaVista")) {
        carga.remove();
    }

    // true = se reproduce en cada recarga.
    // false = solo se reproduce una vez por pestaña.
    const repetirSiempre = true;

    if (!repetirSiempre && sessionStorage.getItem("cargaVista")) {
        carga.remove();

    } else {

        // Elementos de la animación: tinta, pluma y contador.
        const trazo = carga.querySelector(".carga__trazo");
        const pluma = carga.querySelector(".carga__pluma");
        const contador = carga.querySelector(".carga__contador");

        // Creo el recorrido en zigzag que sigue la tinta.
        let recorrido = "M 0 38";
        let arriba = true;

        for (let x = 9; x <= 324; x += 9) {
            recorrido += ` L ${x} ${arriba ? 4 : 38}`;
            arriba = !arriba;
        }

        trazo.setAttribute("d", recorrido);

        const duracion = 4700;
        let inicio = null;

        // Animo la escritura y actualizo el porcentaje de carga.
        function escribir(ahora) {

            if (inicio === null) inicio = ahora;

            const avance = Math.min((ahora - inicio) / duracion, 1);

            // Hace que se vaya dibujando el recorrido.
            trazo.style.strokeDashoffset = 1.0 * (1 - avance);

            // Mueve la pluma de izquierda a derecha con un pequeño movimiento.
            const x = avance * 310;
            const y = 22 + Math.sin(avance * 60) * 10;

            pluma.setAttribute("transform", `translate(${x} ${y})`);
            pluma.style.opacity = 1;

            // Actualiza el contador del 0 al 100.
            contador.textContent = Math.round(avance * 100);

            if (avance < 1) {
                requestAnimationFrame(escribir);
            } else {
                terminar();
            }
        }

        // Cuando termina la escritura, desaparece la pantalla de carga.
        function terminar() {

            pluma.style.opacity = 0;

            // Guardo que la animación ya se ha reproducido.
            sessionStorage.setItem("cargaVista", "si");

            // Primero comienza la animación de salida y después se elimina.
            setTimeout(() => carga.classList.add("is-saliendo"), 500);
            setTimeout(() => carga.remove(), 2900);
        }

        // Espero a que terminen los primeros efectos visuales para empezar.
        setTimeout(() => requestAnimationFrame(escribir), 2100);
    }
}


/* ========   EFECTOS ---> DE SCROLL VERTICAL =========
   === Inicio y Sobre mí======= */

(() => {

    // Respeto la preferencia del usuario de reducir animaciones.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Selecciono las secciones principales.
    const hojas = document.querySelectorAll("main > section");

    // Este efecto solo se aplica cuando hay al menos tres secciones.
    if (hojas.length < 3) return;

    hojas.forEach((hoja) => hoja.classList.add("hoja"));

    // Actualizo el efecto de las secciones según el desplazamiento.
    function actualizar() {

        hojas.forEach((hoja, i) => {

            // Ajusto la posición de cada sección.
            if (!hoja.classList.contains("last")) {
                hoja.style.top = `${Math.min(0, window.innerHeight - hoja.offsetHeight)}px`;
            }

            const siguiente = hojas[i + 1];

            // La última sección no necesita este efecto.
            if (!siguiente) return;

            // Calculo cuánto está cubriendo la siguiente sección.
            const solape = hoja.getBoundingClientRect().bottom -
                siguiente.getBoundingClientRect().top;

            const alto = Math.min(hoja.offsetHeight, window.innerHeight);
            const tapado = Math.max(0, Math.min(1, solape / alto));

            // Aplico desenfoque y reducción de tamaño progresivos.
            hoja.style.filter = `blur(${tapado * 1.8}px)`;
            hoja.style.transform = `scale(${1 - tapado * 0.04})`;
        });
    }

    // Actualizo el efecto al hacer scroll, cambiar el tamaño o cargar la página.
    window.addEventListener("scroll", actualizar);
    window.addEventListener("resize", actualizar);
    window.addEventListener("load", actualizar);

    actualizar();


    // ------------------------------------------------------
    // 2.1. ELEVACIÓN DE TARJETAS AL APARECER
    // ------------------------------------------------------

    const tarjetas = document.querySelectorAll(
        ".tarjeta-proyecto, .servicio, .paso__contenido, .sobre-mi__tarjeta-formacion"
    );

    // Detecto cuándo una tarjeta entra en la pantalla.
    const observador = new IntersectionObserver((entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                // Activo la animación de entrada.
                entrada.target.classList.add("is-arriba");

                // Dejo de observarla porque solo se anima una vez.
                observador.unobserve(entrada.target);
            }
        });

    }, { threshold: 0.2 });

    // Preparo todas las tarjetas para la animación.
    tarjetas.forEach((tarjeta) => {
        tarjeta.classList.add("elevable");
        observador.observe(tarjeta);
    });

})();


/* ==========================================================
   3. TRANSICIONES ENTRE PÁGINAS
   Bloques de colores y desplazamiento horizontal
   ========================================================== */

(() => {

    // Desactivo las animaciones si el usuario prefiere menos movimiento.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const principal = document.querySelector("main");
    if (!principal) return;

    // Colores pastel utilizados en la transición.
    const colores = [
        "rgb(236 169 193 / 0.85)",
        "rgb(133 171 215 / 0.85)",
        "rgb(228 217 251 / 0.9)",
        "rgb(215 250 232 / 0.9)",
        "rgb(252 220 223 / 0.9)"
    ];

    // Creo los cinco bloques que forman el telón de transición.
    function crearTelon() {

        const telon = document.createElement("div");
        telon.className = "telon";

        colores.forEach((color, i) => {

            const bloque = document.createElement("span");
            bloque.className = "telon__bloque";

            bloque.style.background = color;
            bloque.style.setProperty("--orden", i);

            telon.appendChild(bloque);
        });

        document.body.appendChild(telon);

        return telon;
    }


    // ------------------------------------------------------
    // 3.1. TRANSICIÓN AL ENTRAR EN UNA PÁGINA
    // ------------------------------------------------------

    // Recupero el tipo de transición que ha dejado la página anterior.
    const tipo = sessionStorage.getItem("transicion");

    // Borro el dato para que no se repita al volver a cargar.
    sessionStorage.removeItem("transicion");


    // Si venimos desde una tarjeta de proyecto, aparecen los bloques.
    if (tipo === "bloques") {

        const telon = crearTelon();

        telon.classList.add("telon--cubierto");
        principal.classList.add("pagina-pagio-aparece");

        setTimeout(() => {

            telon.classList.remove("telon--cubierto");
            telon.classList.add("telon--sale");

        }, 200);

        setTimeout(() => {

            telon.remove();
            principal.classList.remove("pagina-pagio-aparece");

        }, 1550);
    }


    // Si venimos de un enlace horizontal, la página entra desde la derecha.
    if (tipo === "horizontal") {

        principal.classList.add("entra-derecha");

        principal.addEventListener("animationend", (evento) => {

            if (evento.target === principal) {
                principal.classList.remove("entra-derecha");
            }
        });
    }


    // ------------------------------------------------------
    // 3.2. TRANSICIONES AL HACER CLIC EN LOS ENLACES
    // ------------------------------------------------------

    document.addEventListener("click", (evento) => {

        // Evito interferir con clics secundarios o combinaciones de teclas.
        if (evento.button !== 0 || evento.ctrlKey ||
            evento.metaKey || evento.shiftKey) return;

        const enlace = evento.target.closest("a");


        // CASO 1: enlace con transición horizontal.
        if (enlace && enlace.dataset.transicion === "horizontal") {

            evento.preventDefault();

            principal.classList.add("sale-izquierda");

            // Guardo el tipo de transición para la siguiente página.
            sessionStorage.setItem("transicion", "horizontal");

            setTimeout(() => {
                location.href = enlace.href;
            }, 600);

            return;
        }


        // CASO 2: tarjeta que lleva al detalle de Pagio.
        const tarjeta = evento.target.closest("article");

        const detalle = tarjeta
            ? tarjeta.querySelector('a[href$="proyectospagio.html"]')
            : null;

        if (!detalle) return;

        // Si se pulsa otro enlace de la tarjeta, no aplico esta transición.
        if (enlace && enlace !== detalle) return;

        evento.preventDefault();

        // Evito iniciar otra transición si ya hay una en marcha.
        if (document.querySelector(".telon")) return;

        crearTelon().classList.add("telon--cubre");

        sessionStorage.setItem("transicion", "bloques");

        setTimeout(() => {
            location.href = detalle.href;
        }, 1000);

    });


    // Limpio las transiciones cuando se vuelve atrás en el navegador.
    window.addEventListener("pageshow", () => {

        document.querySelectorAll(".telon").forEach((telon) => telon.remove());

        principal.classList.remove("sale-izquierda");
    });

})();


/* ==== ---- EFECTO MÁQUINA DE ESCRIBIR---=======
   Títulos de las diferentes páginas */

(() => {

    // Si el usuario prefiere menos movimiento, no activo el efecto.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Títulos que tendrán el efecto en cada página.
    const selectores = [
        ".presentacion__saludo",
        ".presentacion__titulo",
        ".proyectos__intro__titulo",
        ".sobre-mi__titulo-principal",
        ".sobre-mi__subtitulo-principal",
        ".sobre-mi__frase",
        ".contacto__titulo"
    ];

    // Selecciono solo los títulos que existen en la página actual.
    const titulos = document.querySelectorAll(selectores.join(","));

    if (titulos.length === 0) return;

    const velocidad = 55;


    // ----  DIVIDIR LOS TEXTOS EN LETRAS----


    function dividirLetras(elemento) {

        Array.from(elemento.childNodes).forEach((hijo) => {

            // Si el contenido es texto, separo sus caracteres.
            if (hijo.nodeType === Node.TEXT_NODE) {

                if (!hijo.textContent.trim()) return;

                const texto = hijo.textContent.replace(/\s+/g, " ");
                const paquete = document.createDocumentFragment();

                for (const caracter of texto) {

                    const letra = document.createElement("span");

                    letra.className = "letra";
                    letra.setAttribute("aria-hidden", "true");
                    letra.textContent = caracter;

                    paquete.appendChild(letra);
                }

                elemento.replaceChild(paquete, hijo);

            } else if (hijo.nodeType === Node.ELEMENT_NODE) {

                // Si hay etiquetas dentro del título, también separo su texto.
                dividirLetras(hijo);
            }
        });
    }


    // Guardo el texto completo para que siga siendo accesible.
    titulos.forEach((titulo) => {

        titulo.setAttribute(
            "aria-label",
            titulo.textContent.replace(/\s+/g, " ").trim()
        );

        dividirLetras(titulo);
    });


    // ----- ESCRIBIR LAS LETRAS DE CADA TÍTULO ---


    function escribir(titulo, alTerminar) {

        const letras = titulo.querySelectorAll(".letra");
        let numero = 0;

        const reloj = setInterval(() => {

            // Quito el cursor de la letra anterior.
            if (numero > 0) {
                letras[numero - 1].classList.remove("is-actual");
            }

            // Cuando ya están escritas todas las letras, termino.
            if (numero === letras.length) {

                clearInterval(reloj);
                alTerminar();

                return;
            }

            // Muestro la siguiente letra y activo el cursor.
            letras[numero].classList.add("is-escrita", "is-actual");

            numero++;

        }, velocidad);
    }


    // ------  TÍTULOS UNO DESPUÉS DE OTRO , poco a poco


    function siguiente(posicion) {

        if (posicion >= titulos.length) return;

        escribir(titulos[posicion], () => {

            setTimeout(() => siguiente(posicion + 1), 250);
        });
    }


    //  ESPERAR A QUE TERMINE LA PANTALLA DE CARGA


    const espera = setInterval(() => {

        const carga = document.querySelector(".carga");

        if (!carga || carga.classList.contains("is-saliendo")) {

            clearInterval(espera);
            siguiente(0);
        }

    }, 150);

})();


/* ====== EFECTO:  BOTONES MAGNÉTICOS ==========
   Efecto de movimiento al acercar el ratón ====== */


(() => {

    // Solo activo el efecto en dispositivos con ratón.
    const hayRaton = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    const menosMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!hayRaton || menosMovimiento) return;


    // Selecciono los botones y enlaces que tendrán el efecto.
    const botones = document.querySelectorAll(
        ".boton, .enlace__card, .sobre-mi__boton, .contacto__boton, a.pagio-arquitectura__enlace, .subir"
    );

    botones.forEach((boton) => {

        boton.classList.add(".magnetico");

        // Los enlaces inline necesitan inline-block para poder desplazarse.
        if (getComputedStyle(boton).display === "inline") {
            boton.style.display = "inline-block";
        }
    });


    const alcance = 70;
    const fuerza = 0.10;


    // Detecto la posición del ratón y acerco los botones ligeramente.
    document.addEventListener("mousemove", (evento) => {

        botones.forEach((boton) => {

            const caja = boton.getBoundingClientRect();

            // Distancia del ratón respecto al centro del botón.
            const dx = evento.clientX - (caja.left + caja.width / 2);
            const dy = evento.clientY - (caja.top + caja.height / 2);

            // Compruebo si el ratón está dentro del área de atracción.
            const cerca =
                Math.abs(dx) < caja.width / 2 + alcance &&
                Math.abs(dy) < caja.height / 2 + alcance;

            // Si está cerca, el botón sigue un poco al ratón.
            boton.style.translate = cerca
                ? `${dx * fuerza}px ${dy * fuerza}px`
                : "0px 0px";
        });
    });

})();


/* ======= --- ANIMACION:  LIGHTBOX =====  -->IMÁGENES DE imagenes solucon de proyecto ---==== */

(() => {

    // Selecciono la ventana, la imagen ampliada y el botón de cerrar.
    const lightbox = document.querySelector("#lightbox");

    if (!lightbox) return;

    const imagenAmpliada = lightbox.querySelector(".lightbox__imagen");
    const botonCerrar = lightbox.querySelector(".lightbox__cerrar");

    // Selecciono las imágenes de la galería de Pagio.
    const imagenes = document.querySelectorAll(
        ".pagio-solucion__pantalla img"
    );


    //  ABRIR EL LIGHTBOX


    imagenes.forEach((imagen) => {

        imagen.addEventListener("click", () => {

            // Copio la imagen y su descripción a la ventana ampliada.
            imagenAmpliada.src = imagen.src;
            imagenAmpliada.alt = imagen.alt;

            // Muestro la ventana.
            lightbox.classList.add("is-abierto");
            lightbox.setAttribute("aria-hidden", "false");

            // Evito que la página se mueva mientras está abierta.
            document.body.style.overflow = "hidden";

            // Llevo el foco al botón de cerrar.
            botonCerrar.focus();
        });
    });


    // CERRAR EL LIGHTBOX


    function cerrarLightbox() {

        lightbox.classList.remove("is-abierto");
        lightbox.setAttribute("aria-hidden", "true");

        // Recupero el desplazamiento normal de la página.
        document.body.style.overflow = "";

        // Limpio la imagen para que no quede cargada.
        imagenAmpliada.src = "";
        imagenAmpliada.alt = "";
    }


    // Cierro al pulsar el botón X.
    botonCerrar.addEventListener("click", cerrarLightbox);


    // Cierro al hacer clic en el fondo oscuro.
    lightbox.addEventListener("click", (evento) => {

        if (evento.target === lightbox) {
            cerrarLightbox();
        }
    });


    // Cierro también al pulsar Escape.
    document.addEventListener("keydown", (evento) => {

        if (evento.key === "Escape" && lightbox.classList.contains("is-abierto")) {
            cerrarLightbox();
        }
    });

})();
