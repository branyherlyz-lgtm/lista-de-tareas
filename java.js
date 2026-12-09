const formulario = document.getElementById('formulario-tarea');
const inputTarea = document.getElementById('input-tarea');
const listaTareas = document.getElementById('lista-tareas');

let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

function guardarTareas() {
localStorage.setItem('tareas', JSON.stringify(tareas));
}

function renderizarTareas() {
    listaTareas.innerHTML = '';

tareas.forEach((tarea, index) => {
    const li = document.createElement('li');
    if (tarea.completada) {
      li.classList.add('completada');
    }

    const divInfo = document.createElement('div');
    divInfo.classList.add('tarea-info');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = tarea.completada;
    checkbox.addEventListener('change', () => alternarCompletada(index));

    const span = document.createElement('span');
    span.classList.add('tarea-texto');
    span.textContent = tarea.texto;

    divInfo.appendChild(checkbox);
    divInfo.appendChild(span);

    const divAcciones = document.createElement('div');
    divAcciones.classList.add('acciones');

    const btnEditar = document.createElement('button');
    btnEditar.textContent = 'Editar';
    btnEditar.classList.add('btn-editar');
    btnEditar.addEventListener('click', () => editarTarea(index));

    const btnBorrar = document.createElement('button');
    btnBorrar.textContent = 'Borrar';
    btnBorrar.classList.add('btn-borrar');
    btnBorrar.addEventListener('click', () => borrarTarea(index));

    divAcciones.appendChild(btnEditar);
    divAcciones.appendChild(btnBorrar);

    li.appendChild(divInfo);
    li.appendChild(divAcciones);
    listaTareas.appendChild(li);
  });
}

formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  const texto = inputTarea.value.trim();
  if (texto === '') return;

  tareas.push({ texto: texto, completada: false });
  inputTarea.value = '';
  guardarTareas();
  renderizarTareas();
});

function alternarCompletada(index) {
  tareas[index].completada = !tareas[index].completada;
  guardarTareas();
  renderizarTareas();
}

function editarTarea(index) {
  const nuevoTexto = prompt('Edita tu tarea:', tareas[index].texto);
  if (nuevoTexto !== null && nuevoTexto.trim() !== '') {
    tareas[index].texto = nuevoTexto.trim();
    guardarTareas();
    renderizarTareas();
  }
}

function borrarTarea(index) {
  tareas.splice(index, 1);
  guardarTareas();
  renderizarTareas();
}

renderizarTareas();