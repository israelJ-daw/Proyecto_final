
const buscadorTareasProyecto = document.getElementById("buscarTareasProyecto");

if (buscadorTareasProyecto) {

    const tabla = document.querySelector("#tablaTareasProyecto tbody");
    const contador = document.getElementById("contadorTareasProyecto");
    const botonBuscar = document.getElementById("botonBuscarProyecto");

    const idProyecto = buscadorTareasProyecto.dataset.proyecto;

    const tablaCompleta = document.getElementById("tablaTareasProyecto");

    const urlEditar = tablaCompleta.dataset.editarUrl;
    const urlEliminar = tablaCompleta.dataset.eliminarUrl;
    const urlSubtareas = tablaCompleta.dataset.subtareasUrl;
    const urlCategoria = tablaCompleta.dataset.categoriaUrl;

    function buscarTareas() {

        const buscar = buscadorTareasProyecto.value;

        fetch("/buscar_tareas_proyecto/?buscar=" +
            encodeURIComponent(buscar) +
            "&proyecto=" + idProyecto)

            .then(response => {
                if (!response.ok) {
                    throw new Error("Error al buscar las tareas");
                }

                return response.json();
            })

            .then(datos => {

                tabla.innerHTML = "";

                contador.textContent = datos.length + " tareas";

                if (datos.length === 0) {

                    tabla.innerHTML = `
                        <tr>
                            <td colspan="7" class="text-center py-4">
                                🔍 No se encontraron tareas
                            </td>
                        </tr>
                    `;

                    return;
                }

                datos.forEach(tarea => {

                    const fila = document.createElement("tr");

                    let claseEstado = "";
                    let nombreEstado = "";

                    if (tarea.estado === "pendiente") {
                        claseEstado = "bg-warning text-dark";
                        nombreEstado = "Pendiente";
                    } else if (tarea.estado === "en_progreso") {
                        claseEstado = "bg-info text-dark";
                        nombreEstado = "En progreso";
                    } else if (tarea.estado === "completada") {
                        claseEstado = "bg-success";
                        nombreEstado = "Completada";
                    } else {
                        claseEstado = "bg-secondary";
                        nombreEstado = tarea.estado;
                    }

                    let clasePrioridad = "";
                    let nombrePrioridad = "";

                    if (tarea.prioridad === "alta") {
                        clasePrioridad = "bg-danger";
                        nombrePrioridad = "Alta";
                    } else if (tarea.prioridad === "media") {
                        clasePrioridad = "bg-warning text-dark";
                        nombrePrioridad = "Media";
                    } else {
                        clasePrioridad = "bg-success";
                        nombrePrioridad = "Baja";
                    }

                    const urlEditarTarea = urlEditar.replace("/0/", "/" + tarea.id + "/");
                    const urlEliminarTarea = urlEliminar.replace("/0/", "/" + tarea.id + "/");
                    const urlSubtareasTarea = urlSubtareas.replace("/0/", "/" + tarea.id + "/");
                    const urlCategoriaTarea = urlCategoria.replace("/0/", "/" + tarea.id + "/");

                    let categoriaHTML = "";

                    if (tarea.categoria) {

                        categoriaHTML = `
                            <div class="border rounded-3 p-2">
                                <div class="fw-semibold">
                                    🏷️ ${tarea.categoria.nombre}
                                </div>

                                ${tarea.categoria.descripcion ? `
                                    <small class="text-muted">
                                        ${tarea.categoria.descripcion}
                                    </small>
                                ` : ""}
                            </div>
                        `;

                    } else {

                        categoriaHTML = `
                            <a href="${urlCategoriaTarea}"
                               class="btn btn-proyecto btn-sm">
                                ➕ Añadir
                            </a>
                        `;

                    }

                    fila.innerHTML = `

                        <td>
                            <div class="fw-semibold fs-6">
                                📋 ${tarea.titulo}
                            </div>

                            ${tarea.descripcion ? `
                                <small class="text-muted">
                                    ${tarea.descripcion}
                                </small>
                            ` : ""}
                        </td>

                        <td>
                            <span class="badge ${claseEstado}">
                                ${nombreEstado}
                            </span>
                        </td>

                        <td>
                            <span class="badge ${clasePrioridad}">
                                ${nombrePrioridad}
                            </span>
                        </td>

                        <td>
                            ${tarea.fecha_vencimiento || '<span class="text-muted">—</span>'}
                        </td>

                        <td>
                            ${categoriaHTML}
                        </td>

                        <td class="text-center">

                            <form method="post"
                                  action="${urlEliminarTarea}"
                                  class="form-completar">

                                <label class="check-completar">

                                    <input
                                        type="checkbox"
                                        class="completar-tarea"
                                        ${tarea.completada ? "checked" : ""}>

                                    <span class="texto-completar">
                                        ${tarea.completada ? "Completada" : "Completar"}
                                    </span>

                                </label>

                            </form>

                        </td>

                        <td>
                            <div class="d-flex flex-column gap-2">

                                <a href="${urlEditarTarea}"
                                   class="btn btn-guapo btn-sm">
                                    ✏️ Editar
                                </a>

                                <form method="post" action="${urlEliminarTarea}">
                                    <button type="submit" class="btn-eliminar w-100">
                                        🗑️ Eliminar
                                    </button>
                                </form>

                                <a href="${urlSubtareasTarea}"
                                   class="btn-proyecto text-center">
                                    📋 Subtareas
                                </a>

                            </div>
                        </td>

                    `;

                    tabla.appendChild(fila);

                });

            })

            .catch(error => {
                console.error("Error al buscar las tareas:", error);
            });

    }

    buscadorTareasProyecto.addEventListener("input", buscarTareas);

    botonBuscar.addEventListener("click", buscarTareas);

}
