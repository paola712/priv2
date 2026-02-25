document.addEventListener("DOMContentLoaded", function() {

    const botones = document.querySelectorAll(".botones-futuro button");
    const texto = document.getElementById("textoFuturo");

    botones.forEach(boton => {
        boton.addEventListener("click", function() {

            const contenido = boton.getAttribute("data-texto");

            texto.textContent = contenido;

            texto.classList.remove("visible");
            void texto.offsetWidth;
            texto.classList.add("visible");

        });
    });

});