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