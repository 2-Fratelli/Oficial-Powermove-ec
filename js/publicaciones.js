(() => {
    const modal = document.getElementById("publication-modal");
    const modalContent = document.getElementById("publication-modal-content");

    if (!modal || !modalContent) return;

    let previousFocus = null;

    function openPublication(card) {
        const template = card.querySelector(".publication-content");

        if (!template) return;

        previousFocus = document.activeElement;

        // Cargar el contenido completo de la publicación.
        modalContent.replaceChildren(
            template.content.cloneNode(true)
        );

        // Identificar el título para accesibilidad.
        const title = modalContent.querySelector("h2");

        if (title) {
            title.id = "publication-modal-title";
            modal.setAttribute("aria-labelledby", title.id);
        }

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("publication-modal-open");

        const closeButton = modal.querySelector(
            ".publication-modal-close"
        );

        if (closeButton) closeButton.focus();
    }

    function closePublication() {
        if (!modal.classList.contains("is-open")) return;

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("publication-modal-open");

        modalContent.replaceChildren();

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    // Abrir publicaciones.
    document.querySelectorAll("[data-open-publication]")
        .forEach(button => {
            button.addEventListener("click", () => {
                const card = button.closest(".publication-card");

                if (card) openPublication(card);
            });
        });

    // Cerrar mediante botones y fondo.
    modal.querySelectorAll("[data-close-publication]")
        .forEach(button => {
            button.addEventListener("click", closePublication);
        });

    // Cerrar con Escape.
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closePublication();
        }
    });
})();