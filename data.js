let notas = []; //este es el arreglo
const listaNotas = document.getElementById("listaNotas");
const notaForm = document.getElementById("notaForm");
const limpiarTodoBtn = document.getElementById("limpiarTodoBtn");
const notaModal = new bootstrap.Modal(document.getElementById("notaModal"));

// esto para que no se borre cuando recargo la pagina
window.addEventListener("DOMContentLoaded", () => {
  const notasGuardadas = JSON.parse(localStorage.getItem("notas"));
  if (notasGuardadas) {
    notas = notasGuardadas;
  }
  mostrarNotas();
});

// agregar nota
notaForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const contenido = document.getElementById("contenido").value.trim();

  if (titulo === "" || contenido === "") {
    alert("agrega algo, no se pueden gardar notas vacias!!!");
    return;
  }

  // creo una nota
  const nuevaNota = {
    id: Date.now(),
    titulo,
    contenido
  };

  // con esto quiero recuperar el arreglo del localStorage
  const notasGuardadas = JSON.parse(localStorage.getItem("notas")) || [];
  notasGuardadas.push(nuevaNota); // Agregar la nueva nota
  localStorage.setItem("notas", JSON.stringify(notasGuardadas));

  // Actualizar el arreglo en memoria
  notas = notasGuardadas;

  // Limpiar formulario y cerrar modal
  notaForm.reset();
  notaModal.hide();

  // Mostrar notas actualizadas
  mostrarNotas();
});

// muestro las notas
function mostrarNotas() {
  listaNotas.innerHTML = ""; // Limpiar la sección
  const notasGuardadas = JSON.parse(localStorage.getItem("notas")) || [];

  if (notasGuardadas.length === 0) {
    listaNotas.innerHTML = `<p class="text-center text-muted">No hay notas guardadas.</p>`;
    return;
  }

  notasGuardadas.forEach((nota) => {
    const col = document.createElement("div");
    col.className = "col-md-4";

    col.innerHTML = `
      <div class="card shadow-sm">
        <div class="card-body">
          <h5 class="card-title">${nota.titulo}</h5>
          <p class="card-text">${nota.contenido}</p>
          <button class="btn btn-sm btn-danger" onclick="eliminarNota(${nota.id})">Eliminar</button>
        </div>
      </div>
    `;

    listaNotas.appendChild(col);
  });
}


// uso esto para eliminar una sola nota
function eliminarNota(id) {
  if (confirm("¿Seguro que deseas eliminar esta nota?")) {
    // Recuperar arreglo actual
    const notasGuardadas = JSON.parse(localStorage.getItem("notas")) || [];
    const nuevasNotas = notasGuardadas.filter(nota => nota.id !== id);

    // Guardar arreglo actualizado
    localStorage.setItem("notas", JSON.stringify(nuevasNotas));
    notas = nuevasNotas;

    mostrarNotas();
  }
}

// borro todas las notas
limpiarTodoBtn.addEventListener("click", () => {
  if (confirm("¿Seguro que quieres borrar todas las notas?")) {
    localStorage.removeItem("notas"); 
    notas = []; 
    mostrarNotas();
  }
});
