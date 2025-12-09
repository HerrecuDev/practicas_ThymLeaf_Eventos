// Información del navegador
document.getElementById("infoNavegador").innerHTML = `
Navegador: ${navigator.appName} <br>
Versión: ${navigator.appVersion} <br>
Pantalla: ${screen.width} x ${screen.height} <br>
URL actual: ${location.href}
`;

const listaTareas = document.getElementById("listaTareas");
const inputTarea = document.getElementById("nuevaTarea");
const btnAgregar = document.getElementById("agregarTarea");

// Funciones a completar:
// 1. agregarTarea
// 2. eliminarTarea
// 3. abrirModalEditar
// 4. guardarEdicion
// 5. inicializar y cargar tareas
