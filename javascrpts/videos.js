document.addEventListener("DOMContentLoaded", function() {

    const botones = document.querySelectorAll(".botones-videos button");
    const frame = document.getElementById("videoFrame");
    const mensaje = document.getElementById("mensajeVideo");

    botones.forEach(boton => {
        boton.addEventListener("click", function() {

            const link = boton.getAttribute("data-video");
            const texto = boton.getAttribute("data-texto");
            const estado = boton.getAttribute("data-estado");

            // Cambiar texto
            mensaje.textContent = texto;

            // Mostrar video desde Drive
            frame.src = link;
            frame.style.display = "block";

            // Cambiar fondo según estado
            document.body.classList.remove("triste", "feliz", "enojada", "estresada");
            document.body.classList.add(estado);
        });
    });

});

