import { useState, useEffect } from "react";
import "../styles/tasks.css";


function TaskList() {
const [mostrarModal, setMostrarModal] = useState(false);
const [tareaAEliminar, setTareaAEliminar] = useState(null);
const [filtro, setFiltro] = useState("todas");
  // 🧠 Estado de tareas (con LocalStorage)
  const [tareas, setTareas] = useState(() => {
    const tareasGuardadas = localStorage.getItem("tareas");
    return tareasGuardadas ? JSON.parse(tareasGuardadas) : [];
  });

  // ✏️ Estado del input
  const [nuevaTarea, setNuevaTarea] = useState("");

  // ➕ Agregar tarea
  const agregarTarea = () => {
    if (nuevaTarea.trim() === "") return;

    const nueva = {
      id: Date.now(),
      texto: nuevaTarea,
      completada: false,
    };

    setTareas([...tareas, nueva]);
    setNuevaTarea("");
  };

  // 💾 Guardar en localStorage
  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  // ✅ Marcar completada / pendiente
  const toggleCompletada = (id) => {
  setTareas((prevTareas) =>
    prevTareas.map((tarea) =>
      tarea.id === id
        ? { ...tarea, completada: !tarea.completada }
        : tarea
    )
  );
};

const solicitarEliminar = (id) => {
  setTareaAEliminar(id);
  setMostrarModal(true);
};

const confirmarEliminar = () => {
  setTareas((prevTareas) =>
    prevTareas.filter((tarea) => tarea.id !== tareaAEliminar)
  );
  setMostrarModal(false);
  setTareaAEliminar(null);
};

const cancelarEliminar = () => {
  setMostrarModal(false);
  setTareaAEliminar(null);
};


  const totalTareas = tareas.length;
const tareasCompletadas = tareas.filter(
  (tarea) => tarea.completada
).length;

const porcentaje =
  totalTareas === 0
    ? 0
    : Math.round((tareasCompletadas / totalTareas) * 100);

    const tareasFiltradas = tareas.filter((tarea) => {
  if (filtro === "completadas") return tarea.completada;
  if (filtro === "pendientes") return !tarea.completada;
  return true; // todas
});


  return (
    <section>
      <h3>Mis tareas de hoy</h3>

 <div className="filtros">
  <button
    className={filtro === "todas" ? "activo" : ""}
    onClick={() => setFiltro("todas")}
  >
    Todas
  </button>

  <button
    className={filtro === "pendientes" ? "activo" : ""}
    onClick={() => setFiltro("pendientes")}
  >
    Pendientes
  </button>

  <button
    className={filtro === "completadas" ? "activo" : ""}
    onClick={() => setFiltro("completadas")}
  >
    Completadas
  </button>
</div>

    <p>
  {tareasCompletadas} de {totalTareas} tareas completadas ({porcentaje}%)
</p>

<div className="progress-container">
  <div
    className="progress-bar"
    style={{ width: `${porcentaje}%` }}
  />
</div>
      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
      />

      <button onClick={agregarTarea}>Agregar</button>

      <ul>
  {tareasFiltradas.map((tarea) => (
    <li
  key={tarea.id}
  className={`task-item ${tarea.completada ? "completed" : ""}`}
>
  <input
    type="checkbox"
    checked={tarea.completada}
    onChange={() => toggleCompletada(tarea.id)}
  />

  <span>{tarea.texto}</span>

  <button
    className="delete-btn"
    onClick={() => solicitarEliminar(tarea.id)}
    title="Eliminar tarea"
  >
    ❌
  </button>
</li>
  ))}
</ul>
{mostrarModal && (
  <div className="modal-overlay">
    <div className="modal">
      <h4>¿Eliminar tarea?</h4>
      <p>Esta acción no se puede deshacer.</p>

      <div className="modal-botones">
        <button onClick={cancelarEliminar}>Cancelar</button>
        <button className="danger" onClick={confirmarEliminar}>
          Eliminar
        </button>
      </div>
    </div>
  </div>
)}


    </section>
  );
}

export default TaskList;
