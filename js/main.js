console.log("Aula Digital cargado correctamente");

// Redirigir desde las tarjetas de cursos
document.querySelectorAll(".btn-sm").forEach(btn => {
    btn.addEventListener("click", e => {
        const titulo = e.target.closest(".card-body").querySelector("h3").textContent;
        const param = titulo.replaceAll(" ", "_");
        window.location.href = `curso.html?curso=${param}`;
    });
});
