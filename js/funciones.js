// ABRIR MODAL DE INICIO DE SESION

function abrirModal() {

    let modal = document.getElementById("modal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "modal";
        modal.className = "modal hidden";
        modal.innerHTML = `
            <div class="modal-contenido">
                <h2>Iniciar sesión</h2>
                <form onsubmit="iniciarSesion(event)">
                    <label>Usuario:</label>
                    <input type="text" id="usuario" required>
                    <label>Contraseña:</label>
                    <input type="password" id="contrasena" required>
                    <button type="submit">Ingresar</button>
                </form>
                <p>
                    ¿No tienes cuenta?
                    <a href="registro.html">Registrarse</a>
                </p>
                <button onclick="cerrarModal()">Cerrar</button>
            </div>
        `;
        document.body.appendChild(modal);
    }

    modal.classList.remove("hidden");

}


// CERRAR MODAL DE INICIO DE SESION

function cerrarModal() {

    const modal = document.getElementById("modal");
    if (modal) {
        modal.classList.add("hidden");
    }

}


// INICIAR SESION

function iniciarSesion(event) {

    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const contrasena = document.getElementById("contrasena").value;

    if (usuario === "admin" && contrasena === "1234") {

        alert("Inicio de sesión exitoso");

        cerrarModal();

        const tablaAlumnos = document.getElementById("tablaAlumnos");
        if (tablaAlumnos) {
            tablaAlumnos.classList.remove("hidden");
        }

    } else {

        alert("Usuario o contraseña incorrectos");

    }

}


// REGISTRAR USUARIO (CUENTA DE ACCESO)

function registrarUsuario(event) {

    event.preventDefault();

    const contrasena = document.getElementById("nuevaContrasena").value;
    const confirmar = document.getElementById("confirmarContrasena").value;

    if (contrasena === confirmar) {

        alert("Usuario registrado correctamente");

    } else {

        alert("Las contraseñas no coinciden");

    }

}


// FORMULARIO DE CONTACTO

function enviarContacto(event) {

    event.preventDefault();

    alert("Mensaje enviado correctamente");

}


// AGENDAR CLASE DE VALORACION (MODAL BOOTSTRAP)

function agendarClase(event) {

    event.preventDefault();

    alert("¡Solicitud enviada! Pronto nos comunicaremos contigo para confirmar tu clase de prueba en DrivePro.");

    const modalEl = document.getElementById("modalReserva");
    if (modalEl && typeof bootstrap !== "undefined") {
        const modalInstance = bootstrap.Modal.getInstance(modalEl);
        if (modalInstance) {
            modalInstance.hide();
        }
    }

}


// INFORMACION DE SERVICIOS (SERVICIOS 1 Y 2)

const SERVICIOS_INFO = {
    renovacion: {
        grupo: "Servicios 1",
        titulo: "Renovación de licencia",
        descripcion: "Te asesoramos y acompañamos en todo el proceso para refrendar o renovar tu licencia de conducción de automóvil o motocicleta de forma rápida y sin filas innecesarias.",
        requisitos: [
            "Documento de identidad original vigente.",
            "Estar inscrito y activo en el RUNT.",
            "Paz y salvo por concepto de multas de tránsito (SIMIT).",
            "Examen de aptitud física, mental y de coordinación motriz (CRC)."
        ],
        duracion: "Gestión acompañada en 1 día hábil."
    },
    runt: {
        grupo: "Servicios 1",
        titulo: "Inscripción RUNT",
        descripcion: "Realiza tu inscripción inicial o actualización de datos en el Registro Único Nacional de Tránsito (RUNT), requisito indispensable para tramitar cualquier licencia o curso de conducción.",
        requisitos: [
            "Cédula de ciudadanía, tarjeta de identidad o documento equivalente.",
            "Correo electrónico y número celular personales.",
            "Validación biométrica (huella, foto y firma) en punto autorizado."
        ],
        duracion: "Registro inmediato en punto de atención."
    },
    soat: {
        grupo: "Servicios 2",
        titulo: "SOAT",
        descripcion: "Gestionamos el Seguro Obligatorio de Accidentes de Tránsito para tu automóvil o motocicleta con respaldo oficial y entrega digital inmediata para que circules siempre protegido.",
        requisitos: [
            "Número de placa del vehículo o motocicleta.",
            "Tarjeta de propiedad (licencia de tránsito).",
            "Documento y datos de contacto del propietario."
        ],
        duracion: "Expedición digital el mismo día."
    },
    examenes: {
        grupo: "Servicios 2",
        titulo: "Exámenes médicos",
        descripcion: "Agendamos tu certificado médico de aptitud física, mental y de coordinación motriz ante un Centro de Reconocimiento de Conductores (CRC) autorizado y avalado por el Ministerio de Transporte.",
        requisitos: [
            "Documento de identidad original.",
            "Asistir con gafas formuladas o audífonos si los utilizas habitualmente.",
            "Inscripción previa en el RUNT."
        ],
        duracion: "Valoración completa en aproximadamente 45 a 60 minutos."
    }
};


function abrirInfoServicio(clave) {

    const info = SERVICIOS_INFO[clave];
    if (!info || typeof bootstrap === "undefined") {
        return;
    }

    let modalEl = document.getElementById("modalInfoServicio");

    if (!modalEl) {
        modalEl = document.createElement("div");
        modalEl.id = "modalInfoServicio";
        modalEl.className = "modal fade";
        modalEl.tabIndex = -1;
        modalEl.setAttribute("aria-labelledby", "modalInfoServicioLabel");
        modalEl.setAttribute("aria-hidden", "true");
        modalEl.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <div>
                            <span id="infoServicioGrupo" class="badge-grupo"></span>
                            <h5 class="modal-title mb-0" id="modalInfoServicioLabel"></h5>
                        </div>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body text-start">
                        <p id="infoServicioDescripcion" class="mb-3"></p>
                        <h6 class="fw-bold mb-2">Requisitos principales:</h6>
                        <ul id="infoServicioRequisitos" class="mb-3 ps-3"></ul>
                        <p class="mb-0 text-muted small"><strong>Tiempo estimado:</strong> <span id="infoServicioDuracion"></span></p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        <button type="button" class="btn btn-primary" id="btnInscribirServicio">Inscribirme</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modalEl);
    }

    document.getElementById("infoServicioGrupo").textContent = info.grupo;
    document.getElementById("modalInfoServicioLabel").textContent = info.titulo;
    document.getElementById("infoServicioDescripcion").textContent = info.descripcion;
    document.getElementById("infoServicioDuracion").textContent = info.duracion;

    const lista = document.getElementById("infoServicioRequisitos");
    lista.innerHTML = info.requisitos.map(req => `<li>${req}</li>`).join("");

    const btnInscribir = document.getElementById("btnInscribirServicio");
    btnInscribir.onclick = function () {
        const instance = bootstrap.Modal.getInstance(modalEl);
        if (instance) {
            instance.hide();
        }
        abrirInscripcion(info.titulo);
    };

    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalInstance.show();

}


// FORMULARIO DE INSCRIPCION A CURSOS Y SERVICIOS (SEPARADO DE REGISTRO DE SESION)

function abrirInscripcion(cursoInicial) {

    if (typeof bootstrap === "undefined") {
        return;
    }

    let modalEl = document.getElementById("modalInscripcion");

    if (!modalEl) {
        modalEl = document.createElement("div");
        modalEl.id = "modalInscripcion";
        modalEl.className = "modal fade";
        modalEl.tabIndex = -1;
        modalEl.setAttribute("aria-labelledby", "modalInscripcionLabel");
        modalEl.setAttribute("aria-hidden", "true");
        modalEl.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="modalInscripcionLabel">Inscripción a Curso o Servicio</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body text-start">
                        <form id="formInscripcionCurso" onsubmit="enviarInscripcion(event)">
                            <div class="mb-3">
                                <label for="cursoInscripcion" class="form-label">Curso o servicio</label>
                                <select id="cursoInscripcion" class="browser-default form-select" required>
                                    <option value="">Selecciona una opción</option>
                                    <option value="Curso de Automóvil (Categoría B1)">Curso de Automóvil (Categoría B1)</option>
                                    <option value="Curso de Motocicleta (Categoría A2)">Curso de Motocicleta (Categoría A2)</option>
                                    <option value="Curso de Servicio Público (Categoría C1)">Curso de Servicio Público (Categoría C1)</option>
                                    <option value="Curso de conducción defensiva">Curso de conducción defensiva</option>
                                    <option value="Renovación de licencia">Renovación de licencia</option>
                                    <option value="Inscripción RUNT">Inscripción RUNT</option>
                                    <option value="SOAT">SOAT</option>
                                    <option value="Exámenes médicos">Exámenes médicos</option>
                                </select>
                            </div>
                            <div class="mb-3">
                                <label for="nombreInscripcion" class="form-label">Nombre completo</label>
                                <input type="text" class="form-control" id="nombreInscripcion" placeholder="Ej. Carlos Ramírez" required>
                            </div>
                            <div class="mb-3">
                                <label for="documentoInscripcion" class="form-label">Documento de identidad</label>
                                <input type="number" class="form-control" id="documentoInscripcion" placeholder="Ej. 1020304050" required>
                            </div>
                            <div class="mb-3">
                                <label for="correoInscripcion" class="form-label">Correo electrónico</label>
                                <input type="email" class="form-control" id="correoInscripcion" placeholder="correo@ejemplo.com" required>
                            </div>
                            <div class="mb-3">
                                <label for="telefonoInscripcion" class="form-label">Teléfono / WhatsApp</label>
                                <input type="tel" class="form-control" id="telefonoInscripcion" placeholder="Ej. 300 123 4567" required>
                            </div>
                            <div class="mb-3">
                                <label for="jornadaInscripcion" class="form-label">Jornada preferida</label>
                                <select id="jornadaInscripcion" class="browser-default form-select" required>
                                    <option value="">Selecciona un horario</option>
                                    <option value="Mañana">Mañana (6:00 a.m. - 12:00 m.)</option>
                                    <option value="Tarde">Tarde (1:00 p.m. - 6:00 p.m.)</option>
                                    <option value="Fines de semana">Sábados y fines de semana</option>
                                </select>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                        <button type="submit" form="formInscripcionCurso" class="btn btn-primary">Confirmar inscripción</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modalEl);
    }

    const selectCurso = document.getElementById("cursoInscripcion");
    if (selectCurso && cursoInicial) {
        selectCurso.value = cursoInicial;
    }

    const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalInstance.show();

}


function enviarInscripcion(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombreInscripcion").value;
    const curso = document.getElementById("cursoInscripcion").value;
    const jornada = document.getElementById("jornadaInscripcion").value;

    alert(`¡Inscripción confirmada!\n\nAspirante: ${nombre}\nPrograma: ${curso}\nJornada: ${jornada}\n\nUn asesor de DrivePro te contactará pronto para iniciar tu proceso.`);

    event.target.reset();

    const modalEl = document.getElementById("modalInscripcion");
    if (modalEl && typeof bootstrap !== "undefined") {
        const modalInstance = bootstrap.Modal.getInstance(modalEl);
        if (modalInstance) {
            modalInstance.hide();
        }
    }

}


// ABRIR AUTOMATICAMENTE EL SERVICIO SELECCIONADO DESDE LA BARRA DE NAVEGACION

function verificarHashServicio() {
    const clave = window.location.hash.replace("#", "");
    if (clave && SERVICIOS_INFO[clave]) {
        abrirInfoServicio(clave);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    verificarHashServicio();

    const carrusel = document.getElementById("carouselExampleCaptions");
    if (carrusel && typeof bootstrap !== "undefined") {
        bootstrap.Carousel.getOrCreateInstance(carrusel, {
            interval: 4500,
            ride: "carousel"
        });
    }

    document.querySelectorAll('a[href^="productos.html#"]').forEach(enlace => {
        enlace.addEventListener("click", function (event) {
            const clave = this.getAttribute("href").split("#")[1];
            if (SERVICIOS_INFO[clave] && window.location.pathname.toLowerCase().endsWith("productos.html")) {
                event.preventDefault();
                if (window.location.hash !== `#${clave}`) {
                    history.replaceState(null, "", `#${clave}`);
                }
                abrirInfoServicio(clave);
            }
        });
    });
});
window.addEventListener("hashchange", verificarHashServicio);
