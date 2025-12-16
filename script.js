// Función para mostrar u ocultar información personal
function mostrarInfo() {
    const info = document.getElementById("info-personal");

    if (info.style.display === "none" || info.style.display === "") {
        info.style.display = "block";
    } else {
        info.style.display = "none";
    }
}

// Evento para mostrar información de habilidades
document.getElementById("btn-habilidades").addEventListener("click", mostrarHabilidades);

// Función reutilizable
function mostrarHabilidades() {
    const detalle = document.getElementById("detalle-habilidades");

    detalle.textContent = 
        "HTML y CSS: Intermedio | JavaScript: Básico | Trabajo en equipo: Avanzado";
}