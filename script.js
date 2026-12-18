const boton = document.getElementById("abrirRegalo");
const mensaje = document.getElementById("mensajeSnoopy");

boton.addEventListener("click", function () {
    mensaje.classList.remove("oculto");    
});