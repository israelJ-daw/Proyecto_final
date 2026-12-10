
const buscadorCategoria = document.getElementById("buscarCategoria");

if (buscadorCategoria) {

    const tablaCategorias = document.getElementById("tablaCategorias");

    const contadorCategorias = document.getElementById("contadorCategorias");

    const botonLimpiar = document.getElementById("limpiarCategoria");

    const tokenCSRF = document.querySelector(
        "#formularioCSRF input[name=csrfmiddlewaretoken]"
    ).value;

    buscadorCategoria.addEventListener("input", function() {

        fetch("/buscar_categoria/?buscar=" + encodeURIComponent(buscadorCategoria.value))
            .then(response => response.json())
            .then(datos => {

                tablaCategorias.innerHTML = "";

                contadorCategorias.textContent = datos.length + " categorías";

                if (datos.length === 0) {

                    tablaCategorias.innerHTML = `
                        <tr>
                            <td colspan="4" class="text-center">
                                🔍 No se encontraron categorías
                            </td>
                        </tr>
                    `;

                    return;
                }

                datos.forEach(categoria => {

                    const fila = document.createElement("tr");

                    fila.innerHTML = `

                        <td>
                            <div class="fw-semibold fs-6">
                                🏷️ ${categoria.nombre}
                            </div>
                        </td>

                        <td>
                            ${categoria.descripcion
                                ? categoria.descripcion
                                : '<span class="text-muted fst-italic">Sin descripción</span>'
                            }
                        </td>

                        <td class="text-center">
                            <span class="badge rounded-pill bg-light text-dark border">
                                ${categoria.tareas}
                            </span>
                        </td>

                        <td>

                            <div class="d-flex gap-2">

                                <a href="/editar_categoria/${categoria.id}/"
                                   class="btn btn-sm btn-guapo">
                                    ✏️ Editar
                                </a>

                                <button
                                    type="button"
                                    class="btn-eliminar"
                                    data-bs-toggle="modal"
                                    data-bs-target="#eliminarCategoriaModal-${categoria.id}">
                                    🗑️ Eliminar
                                </button>

                            </div>

                            <div class="modal fade"
                                 id="eliminarCategoriaModal-${categoria.id}"
                                 tabindex="-1"
                                 aria-hidden="true">

                                <div class="modal-dialog">
                                    <div class="modal-content">

                                        <div class="modal-header" style="background-color: #ff0080; color: white;">

                                            <h5 class="modal-title">
                                                Eliminar categoría
                                            </h5>

                                            <button type="button"
                                                    class="btn-close btn-close-white"
                                                    data-bs-dismiss="modal">
                                            </button>

                                        </div>

                                        <div class="modal-body">
                                            ¿Estás seguro de que quieres eliminar la categoría
                                            <strong>${categoria.nombre}</strong>?
                                        </div>

                                        <div class="modal-footer">

                                            <button type="button"
                                                    class="btn btn-guapo2"
                                                    data-bs-dismiss="modal">
                                                Cancelar
                                            </button>

                                            <form method="post" action="/eliminar_categoria/${categoria.id}/">

                                                <input type="hidden"
                                                       name="csrfmiddlewaretoken"
                                                       value="${tokenCSRF}">

                                                <button type="submit" class="btn btn-guapo">
                                                    Eliminar
                                                </button>

                                            </form>

                                        </div>

                                    </div>
                                </div>

                            </div>

                        </td>

                    `;

                    tablaCategorias.appendChild(fila);

                });

            });

    });

    botonLimpiar.addEventListener("click", function() {

        buscadorCategoria.value = "";
        buscadorCategoria.dispatchEvent(new Event("input"));

    });

}
