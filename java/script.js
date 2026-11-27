
// ===== 1. SALUDO SEGÚN LA HORA =====
const saludo = document.querySelector("#saludo");
const hora = new Date().getHours();
let mensaje;

if (hora < 12) {
    mensaje = "Buenos días.";
} else if (hora < 19) {
    mensaje = "Buenas tardes.";
} else {
    mensaje = "Buenas noches.";
}

saludo.textContent = mensaje + " Gracias por visitar mi portafolio.";


// ===== 2. MODO OSCURO =====
const botonModo = document.querySelector("#btn-modo");

botonModo.addEventListener("click", function () {
    document.body.classList.toggle("oscuro");

    if (document.body.classList.contains("oscuro")) {
        botonModo.textContent = "Modo claro";
    } else {
        botonModo.textContent = "Modo oscuro";
    }
});


// ===== 3. AÑO AUTOMÁTICO EN EL PIE DE PÁGINA =====
const anio = document.querySelector("#anio");
anio.textContent = new Date().getFullYear();


// ===== 4. RETO: BOTÓN "LEER MÁS" =====
const botonLeer = document.querySelector("#leer-mas");
const textoExtra = document.querySelector("#texto-extra");

botonLeer.addEventListener("click", function () {
    textoExtra.classList.toggle("oculto");

    if (textoExtra.classList.contains("oculto")) {
        botonLeer.textContent = "Leer más";
    } else {
        botonLeer.textContent = "Leer menos";
    }
});
 // ===== 5. HABILIDADES DESDE ARREGLOS =====
const habilidadesTecnicas = ["Python", "Lógica de programación", "HTML y CSS", "Desarrollo web", "Ciberseguridad", "Redes"];
const habilidadesPersonales = ["Responsabilidad", "Creatividad", "Organización", "Trabajo en equipo"];

function llenarEtiquetas(selector, arreglo) {
    const lista = document.querySelector(selector);
    for (const habilidad of arreglo) {
        lista.innerHTML += `<li>${habilidad}</li>`;
    }
}

llenarEtiquetas("#habilidades-tecnicas", habilidadesTecnicas);
llenarEtiquetas("#habilidades-personales", habilidadesPersonales);


// ===== 6. RETO: SERVICIOS DESDE UN ARREGLO DE OBJETOS =====
const servicios = [
    { titulo: "Programación", texto: "Conocimientos básicos de Python y lógica de programación." },
    { titulo: "Diseño web", texto: "Creación de páginas utilizando HTML y CSS." },
    { titulo: "Ciberseguridad", texto: "Conocimientos introductorios de seguridad digital." },
    { titulo: "Inteligencia artificial", texto: "Interés por aprender sobre nuevas herramientas de IA." },
    { titulo: "Redes", texto: "Exploración de redes con Cisco Packet Tracer." }
];

function crearServicio(servicio) {
    return `
        <article class="panel servicio">
            <h3>${servicio.titulo}</h3>
            <p>${servicio.texto}</p>
        </article>`;
}

const listaServicios = document.querySelector("#servicios-lista");
for (const servicio of servicios) {
    listaServicios.innerHTML += crearServicio(servicio);
}


// ===== 7. PROYECTOS DESDE OBJETOS + TOTAL =====
const proyectos = [
    { titulo: "Restaurante Siete sopas", texto: "Página informativa con carta y contacto.", imagen: "imagen/proyecto1.jpg.jpeg", alt: "Página de un restaurante" },
    { titulo: "Tienda de Ropa Deportiva", texto: "Catálogo de productos con tarjetas.", imagen: "imagen/proyecto2.jpg.jpeg", alt: "Catálogo de una tienda de ropa deportiva" },
    { titulo: "Mi portafolio", texto: "Este sitio, construido en el curso.", imagen: "imagen/proyecto3.jpg.jpeg", alt: "Portafolio personal" }
];

function crearProyecto(proyecto) {
    return `
        <article class="panel proyecto">
            <img src="${proyecto.imagen}" alt="${proyecto.alt}">
            <div class="proyecto-cuerpo">
                <h3>${proyecto.titulo}</h3>
                <p>${proyecto.texto}</p>
            </div>
        </article>`;
}

const listaProyectos = document.querySelector("#proyectos-lista");
for (const proyecto of proyectos) {
    listaProyectos.innerHTML += crearProyecto(proyecto);
}

document.querySelector("#total-proyectos").textContent =
    `Total de proyectos: ${proyectos.length}`;

// ===== 8. GUARDAR LO ESCRITO EN EL FORMULARIO =====
const formulario = document.querySelector(".formulario");
const camposContacto = ["nombre", "correo", "mensaje"];

for (const id of camposContacto) {
    const campo = document.querySelector("#" + id);

    // Al cargar la página: recuperar lo que se había guardado
    const guardado = localStorage.getItem("contacto-" + id);
    if (guardado !== null) {
        campo.value = guardado;
    }

    // Cada vez que se escribe: guardar el texto
    campo.addEventListener("input", function () {
        localStorage.setItem("contacto-" + id, campo.value);
    });
}

// Al enviar: evitar que la página se recargue y limpiar lo guardado
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    for (const id of camposContacto) {
        localStorage.removeItem("contacto-" + id);
    }

    formulario.reset();
    alert("Mensaje enviado");
});
