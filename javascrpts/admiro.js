document.addEventListener("DOMContentLoaded", function() {

    const botones = document.querySelectorAll(".botones-admiro button");
    const texto = document.getElementById("textoAdmiracion");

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