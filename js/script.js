/* =========================
   JavaScript: interacciones
   - variables, operadores, condicionales, ciclos
   - validación de formulario
   - eventos y manipulación DOM
   ========================= */

/* 3.1 Variables y tipos */
const siteName = "Aula Digital";
let cursosDisponibles = ["HTML & Semántica", "CSS moderno", "JavaScript Interactivo"];
let usuariosRegistrados = 0;
let abierto = true;

console.log(siteName, cursosDisponibles.length, abierto);

/* 3.2 Operadores y expresiones */
let totalEstimadoHoras = cursosDisponibles.length * 20; // ejemplo: 20h por curso
console.log("Horas estimadas totales:", totalEstimadoHoras);

/* 3.3 Condicionales y ciclos */
const cardsBtns = document.querySelectorAll('.btn-sm');
cardsBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const curso = e.currentTarget.dataset.course || "Curso";
        alert(`¡Has solicitado inscripción en: ${curso}`);
    });
});

/* 3.4 Funciones y eventos: formulario */
const form = document.getElementById('formRegistro');
const msg = document.getElementById('msgForm');

form.addEventListener('submit', function(evt){
    evt.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const curso = document.getElementById('curso').value;
    const subs = document.getElementById('suscribir').checked;

    // validación simple
    if(!nombre || !email){
        msg.textContent = "Por favor completa nombre y correo.";
        msg.style.color = "#c0392b";
        return;
    }

    // simulación de registro (podrías enviar a servidor)
    usuariosRegistrados += 1;

    // mostrar mensaje personalizado
    msg.textContent = `¡Gracias ${nombre}! Te has inscrito en "${curso}". (Registros totales: ${usuariosRegistrados})`;
    msg.style.color = "#0b4b83";

    // si el usuario aceptó suscribirse, mostrar detalle
    if(subs){
        const conf = confirm("¿Deseas recibir noticias y descuentos por correo?");
        if(conf){
            console.log("Usuario suscrito:", email);
        }
    }

    // limpiar formulario tras 1.5s
    setTimeout(() => { form.reset(); }, 1500);
});

/* 3.5 Manipulación DOM: recordatorio de evento */
document.getElementById('btnJoin').addEventListener('click', () => {
    const btn = document.getElementById('btnJoin');
    btn.textContent = "Recordatorio activado ✓";
    btn.disabled = true;
    btn.style.opacity = 0.9;
});

/* - añadir pequeñas animaciones o mensajes dinámicos */
(function loadWelcome(){
    // ciclo: mostrar cursos por consola
    for(let i=0; i<cursosDisponibles.length; i++){
        console.log(`Curso ${i+1}: ${cursosDisponibles[i]}`);
    }
})();
