document.addEventListener("DOMContentLoaded", function() {

    const meses = document.querySelectorAll(".mes");
    const mensaje = document.getElementById("mensajeMostrado");

    meses.forEach(function(mes) {
        mes.addEventListener("click", function() {

            const texto = mes.getAttribute("data-mensaje");

            mensaje.textContent = texto;

            mensaje.classList.remove("mensaje-visible");
            void mensaje.offsetWidth;
            mensaje.classList.add("mensaje-visible");

        });
    });

});