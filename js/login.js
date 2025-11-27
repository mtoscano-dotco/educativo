const loginForm = document.getElementById("loginForm");
const loginMsg = document.getElementById("loginMsg");

loginForm.addEventListener("submit", e => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const pass = document.getElementById("loginPass").value.trim();

    if (email === "" || pass === "") {
        loginMsg.textContent = "Debe llenar todos los campos.";
        loginMsg.style.color = "#c0392b";
        return;
    }

    // Simulación de login
    if (email === "admin@aula.com" && pass === "123456") {
        loginMsg.style.color = "green";
        loginMsg.textContent = "Acceso correcto. Redirigiendo...";

        setTimeout(() => {
            window.location.href = "cursos.html";
        }, 1200);

    } else {
        loginMsg.textContent = "Credenciales incorrectas";
        loginMsg.style.color = "#c0392b";
    }
});
