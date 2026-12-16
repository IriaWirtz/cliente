const tareas = document.querySelectorAll('#tareas li');
const pendientes = document.querySelector('#pendientes');

let cuantas = 0;
tareas.forEach((tarea) => {
  if (tarea.classList.contains('hecha') === false) {
    cuantas = cuantas + 1;
  }
});
if (cuantas === 0) {
  pendientes.textContent = 'No quedan tareas';
} else {
  if (cuantas === 1) {
    pendientes.textContent = 'Queda 1 tarea';
  } else {
    pendientes.textContent = 'Quedan ' + cuantas + ' tareas';
  }
}

tareas.forEach((tarea) => {
  tarea.addEventListener('click', () => {
    tarea.classList.toggle('hecha');
    let cuantas = 0;
    tareas.forEach((otra) => {
      if (otra.classList.contains('hecha') === false) {
        cuantas = cuantas + 1;
      }
    });
    if (cuantas === 0) {
      pendientes.textContent = 'No quedan tareas';
    } else {
      if (cuantas === 1) {
        pendientes.textContent = 'Queda 1 tarea';
      } else {
        pendientes.textContent = 'Quedan ' + cuantas + ' tareas';
      }
    }
  });
});
