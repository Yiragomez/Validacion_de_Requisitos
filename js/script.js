document.addEventListener("DOMContentLoaded", () => {

    console.log("Página cargada correctamente");

    // Animación de tarjetas
    const tarjetas = document.querySelectorAll(".card, .herramienta");

    const observador = new IntersectionObserver((entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {
                entrada.target.classList.add("mostrar");
            }

        });

    }, {
        threshold: 0.2
    });

    tarjetas.forEach((tarjeta) => {
        observador.observe(tarjeta);
    });

    // Crear botón volver arriba
    const botonSubir = document.createElement("button");

    botonSubir.innerHTML = "↑";
    botonSubir.id = "btnSubir";

    document.body.appendChild(botonSubir);

    // Mostrar u ocultar botón
    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            botonSubir.style.display = "block";
        } else {
            botonSubir.style.display = "none";
        }

    });

    // Volver arriba suavemente
    botonSubir.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
