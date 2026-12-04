/*
Archivo: inicio.js
Descripción: Controla la página principal de la Librería Escolar.
*/

// Verifica la sesión del usuario
const controlActivo = sessionStorage.getItem("usuarioActivo");
const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
const usuario = usuarios.find(u => u.control === controlActivo);

if (!usuario) {
    alert("Please log in.");
    window.location.href = "login.html";

} else {

    // Muestra la información del estudiante
    document.getElementById("saludo").textContent =
        "Hello, " + usuario.nombre + "!";

    document.getElementById("semestreUsuario").textContent =
        "Semester " + usuario.semestre;


    // Catálogo de libros disponibles
    const libros = [
        {
            id: 1,
            nombre: "Mathematical Thinking 1",
            materia: "Matemáticas",
            semestre: "1",
            precio: 150,
            imagen: "imagenes/mate.jpeg",
            descripcion: "Develop your mathematical thinking skills."
        },
        {
            id: 2,
            nombre: "Language and Communication",
            materia: "Lenguaje",
            semestre: "1",
            precio: 150,
            imagen: "imagenes/lc.jpeg",
            descripcion: "Learn about language and communication."
        },
        {
            id: 3,
            nombre: "Natural and Experimental Sciences",
            materia: "Ciencias",
            semestre: "1",
            precio: 150,
            imagen: "imagenes/cn.jpeg",
            descripcion: "Learn about natural sciences."
        },
        {
            id: 4,
            nombre: "Humanities",
            materia: "Humanidades",
            semestre: "1",
            precio: 150,
            imagen: "imagenes/hu.jpeg",
            descripcion: "Explore humanistic knowledge and thinking."
        },
        {
            id: 5,
            nombre: "English",
            materia: "Inglés",
            semestre: "1",
            precio: 150,
            imagen: "imagenes/ing.jpeg",
            descripcion: "Learning material for English."
        },
        {
            id: 6,
            nombre: "English 3",
            materia: "Inglés 3",
            semestre: "3",
            precio: 150,
            imagen: "imagenes/i3.jpeg",
            descripcion: "Learning material for English."
        },
        {
            id: 7,
            nombre: "Humanities 2",
            materia: "Humanidades 2",
            semestre: "3",
            precio: 150,
            imagen: "imagenes/hu2.jpeg",
            descripcion: "Learning material for humanities."
        },
        {
            id: 8,
            nombre: "Mathematical Thinking 2",
            materia: "Matemáticas 2",
            semestre: "3",
            precio: 150,
            imagen: "imagenes/mate2.jpeg",
            descripcion: "Develop your mathematical thinking skills."
        },
        {
            id: 9,
            nombre: "Natural Sciences 3",
            materia: "Ciencias Naturales 3",
            semestre: "3",
            precio: 150,
            imagen: "imagenes/cn3.jpeg",
            descripcion: "Learning material for natural sciences."
        },
        {
            id: 10,
            nombre: "Language and Communication 3",
            materia: "Lengua y Comunicación 3",
            semestre: "3",
            precio: 150,
            imagen: "imagenes/lc3.jpeg",
            descripcion: "Develop your language and communication skills."
        },
        {
            id: 11,
            nombre: "Advanced Mathematics Topics 2",
            materia: "temas selectos de matematicas 2",
            semestre: "5",
            precio: 150,
            imagen: "imagenes/tm2.jpeg",
            descripcion: "Develop analytical thinking and reasoning skills."
        },
        {
            id: 12,
            nombre: "Energy in Life Processes",
            materia: "la energia en los procesos de la vidad",
            semestre: "5",
            precio: 150,
            imagen: "imagenes/em.jpeg",
            descripcion: "Learning material about energy and life processes."
        },
        {
            id: 13,
            nombre: "Applications of Administration",
            materia: "aplicaciones de la addministracion",
            semestre: "5",
            precio: 150,
            imagen: "imagenes/ad.jpeg",
            descripcion: "Learning material about administration."
        },
        {
            id: 14,
            nombre: "English 5",
            materia: "inlges 5",
            semestre: "5",
            precio: 150,
            imagen: "imagenes/ing5.jpeg",
            descripcion: "Learning material for English."
        },
    ];


    // Filtra los libros según el semestre del usuario
    const librosDisponibles = libros.filter(
        l => l.semestre === String(usuario.semestre)
    );

    const contenedor = document.getElementById("contenedorLibros");


    // Historial de libros por usuario
    const claveHistorial = "historial_" + controlActivo;

    let historial = JSON.parse(
        localStorage.getItem(claveHistorial) || "[]"
    );

    function guardarHistorial() {
        localStorage.setItem(
            claveHistorial,
            JSON.stringify(historial)
        );
    }

    function materiaOcupada(materia) {
        return historial.some(p => p.materia === materia);
    }

    function libroEnCarrito(materia) {
        return carrito.some(p => p.materia === materia);
    }


    // Muestra las tarjetas de libros
    contenedor.innerHTML = librosDisponibles.map(libro => {

        const ocupado = materiaOcupada(libro.materia);

        return `
            <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
                <div class="card libro-card h-100">

                    <img src="${libro.imagen}"
                        class="card-img-top imagen-libro"
                        alt="${libro.nombre}"
                        onerror="this.src='https://placehold.co/400x300?text=Book'">

                    <div class="card-body d-flex flex-column">

                        <h5>${libro.nombre}</h5>

                        <p class="text-muted">
                            Semester ${libro.semestre}
                        </p>

                        <h5 class="text-success">
                            $${libro.precio.toFixed(2)}
                        </h5>

                        <button class="btn btn-outline-primary mt-auto"
                            onclick="verMas(${libro.id})">
                            View Details
                        </button>

                        <button class="btn btn-primary mt-2"
                            onclick="agregarCarrito(${libro.id})"
                            ${ocupado ? "disabled" : ""}>

                            ${ocupado ? "Already Acquired" : "Add to Cart"}

                        </button>

                    </div>
                </div>
            </div>
        `;

    }).join("");


    // Muestra los detalles del libro seleccionado
    window.verMas = function(id) {

        const libro = librosDisponibles.find(l => l.id === id);
        if (!libro) return;

        document.getElementById("tituloLibro").textContent =
            libro.nombre;

        document.getElementById("imagenLibro").src =
            libro.imagen;

        document.getElementById("descripcionLibro").textContent =
            libro.descripcion;

        document.getElementById("precioLibro").textContent =
            libro.precio.toFixed(2);

        const boton = document.getElementById("agregarDesdeModal");

        boton.disabled = materiaOcupada(libro.materia) ||
                         libroEnCarrito(libro.materia);

        boton.textContent = boton.disabled
            ? "Already Added or Acquired"
            : "Add to Cart";

        boton.onclick = () => agregarCarrito(id);

        new bootstrap.Modal(
            document.getElementById("modalLibro")
        ).show();
    };


    // Carrito individual por usuario
    const claveCarrito = "carrito_" + controlActivo;

    let carrito = JSON.parse(
        localStorage.getItem(claveCarrito) || "[]"
    );

    function guardarCarrito() {
        localStorage.setItem(
            claveCarrito,
            JSON.stringify(carrito)
        );
    }


    // Agrega libros al carrito
    window.agregarCarrito = function(id) {

        const libro = librosDisponibles.find(l => l.id === id);
        if (!libro) return;

        if (materiaOcupada(libro.materia)) {
            alert("You have already acquired a book for this subject.");
            return;
        }

        if (libroEnCarrito(libro.materia)) {
            alert("You already have a book for this subject in your cart.");
            return;
        }

        carrito.push({
            ...libro,
            cantidad: 1
        });

        guardarCarrito();
        actualizarCarrito();
        mostrarLibrosActualizados();
    };


    // Actualiza los botones según la disponibilidad de los libros
    function mostrarLibrosActualizados() {

        const botones = contenedor.querySelectorAll(
            "button.btn-primary"
        );

        librosDisponibles.forEach((libro, index) => {

            const boton = botones[index];
            if (!boton) return;

            const ocupado = materiaOcupada(libro.materia) ||
                            libroEnCarrito(libro.materia);

            boton.disabled = ocupado;

            boton.textContent = ocupado
                ? "Already Added or Acquired"
                : "Add to Cart";
        });
    }


    // Elimina libros del carrito
    window.eliminarProducto = function(id) {

        carrito = carrito.filter(p => p.id !== id);

        guardarCarrito();
        actualizarCarrito();
        mostrarLibrosActualizados();
    };


    // Genera un código para identificar la operación
    function generarCodigo() {

        const caracteres = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let codigo = "";

        for (let i = 0; i < 8; i++) {
            codigo += caracteres[
                Math.floor(Math.random() * caracteres.length)
            ];
        }

        return codigo;
    }


    // Genera y muestra el ticket
    function mostrarTicket(operacion) {

        const total = operacion.libros.reduce(
            (suma, libro) => suma + libro.precio,
            0
        );

        const esApartado = operacion.tipo === "apartado";
        const fecha = new Date(operacion.fecha).toLocaleString();

        const ticketHTML = `
            <div class="modal fade" id="modalTicket" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">

                        <div class="modal-header">
                            <h5 class="modal-title">
                                ${esApartado ? "Reservation Receipt" : "Purchase Receipt"}
                            </h5>

                            <button type="button"
                                class="btn-close"
                                data-bs-dismiss="modal">
                            </button>
                        </div>

                        <div class="modal-body">

                            <div class="text-center mb-3">
                                <h4>SCHOOL BOOKSTORE</h4>
                                <p class="text-muted">CBTIS 272</p>
                                <h5>
                                    ${esApartado ? "BOOK RESERVATION" : "PURCHASE CONFIRMATION"}
                                </h5>
                            </div>

                            <hr>

                            <p><strong>Student:</strong> ${usuario.nombre}</p>
                            <p><strong>Student ID:</strong> ${usuario.control}</p>
                            <p><strong>Semester:</strong> ${usuario.semestre}</p>

                            <p><strong>Operation Code:</strong></p>

                            <h3 class="text-center text-primary">
                                ${operacion.codigo}
                            </h3>

                            <hr>

                            <strong>Books:</strong>

                            ${operacion.libros.map(libro => `
                                <div class="d-flex justify-content-between mt-2">
                                    <span>${libro.nombre}</span>
                                    <span>$${libro.precio.toFixed(2)}</span>
                                </div>
                            `).join("")}

                            <hr>

                            <h5 class="text-end">
                                Total: $${total.toFixed(2)}
                            </h5>

                            <p class="text-muted small">
                                Date: ${fecha}
                            </p>

                            <div class="alert ${esApartado ? "alert-warning" : "alert-success"}">

                                ${esApartado
                                    ? "Present this code at the school bookstore to complete your payment."
                                    : "Purchase registered as a school simulation. This receipt does not confirm an actual payment."
                                }

                            </div>

                        </div>

                        <div class="modal-footer">

                            <button class="btn btn-primary"
                                onclick="window.print()">
                                Print Receipt
                            </button>

                            <button class="btn btn-secondary"
                                data-bs-dismiss="modal">
                                Close
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        `;

        const anterior = document.getElementById("modalTicket");
        if (anterior) anterior.remove();

        document.body.insertAdjacentHTML("beforeend", ticketHTML);

        new bootstrap.Modal(
            document.getElementById("modalTicket")
        ).show();
    }


    // Registra una compra o apartado
    window.finalizarCompra = function(tipo) {

        if (carrito.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        const repetidos = carrito.some(
            libro => materiaOcupada(libro.materia)
        );

        if (repetidos) {
            alert("One of the books has already been acquired.");
            return;
        }

        const codigo = generarCodigo();

        const operacion = {
            codigo: codigo,
            tipo: tipo,
            fecha: new Date().toISOString(),
            control: controlActivo,

            libros: carrito.map(libro => ({
                id: libro.id,
                nombre: libro.nombre,
                materia: libro.materia,
                precio: libro.precio
            }))
        };

        // Agrega los libros adquiridos al historial
        operacion.libros.forEach(libro => {

            historial.push({
                materia: libro.materia,
                libroId: libro.id,
                codigo: codigo,
                tipo: tipo,
                fecha: operacion.fecha
            });

        });

        guardarHistorial();

        // Vacía el carrito después de registrar la operación
        carrito = [];

        guardarCarrito();
        actualizarCarrito();
        mostrarLibrosActualizados();

        mostrarTicket(operacion);
    };


    // Actualiza el contenido y total del carrito
    function actualizarCarrito() {

        const contenido = document.getElementById("contenidoCarrito");
        let total = 0;

        contenido.innerHTML = carrito.length
            ? carrito.map(p => {

                total += p.precio;

                return `
                    <div class="border rounded p-3 mb-3
                        d-flex justify-content-between
                        align-items-center flex-wrap gap-2">

                        <div>
                            <strong>${p.nombre}</strong>

                            <p class="mb-0 text-muted">
                                ${p.materia}
                            </p>

                            <p class="mb-0">
                                $${p.precio.toFixed(2)}
                            </p>
                        </div>

                        <button class="btn btn-sm btn-danger"
                            onclick="eliminarProducto(${p.id})">
                            Remove
                        </button>

                    </div>
                `;

            }).join("")

            : '<p class="text-center text-muted">Your cart is empty.</p>';


        if (carrito.length > 0) {

            contenido.innerHTML += `

                <div class="border-top pt-3 mt-3">

                    <h5 class="text-end">
                        Total: $${total.toFixed(2)}
                    </h5>

                    <div class="d-grid gap-2 mt-3">

                        <button class="btn btn-warning"
                            onclick="finalizarCompra('apartado')">
                            Reserve Books
                        </button>

                        <button class="btn btn-success"
                            onclick="finalizarCompra('comprado')">
                            Buy Now
                        </button>

                    </div>

                </div>

            `;
        }

        document.getElementById("contadorCarrito").textContent =
            carrito.length;

        document.getElementById("totalCarrito").textContent =
            "$" + total.toFixed(2);
    }


    // Cierra la sesión del usuario
    window.cerrarSesion = function() {

        if (confirm("Do you want to log out?")) {

            sessionStorage.removeItem("usuarioActivo");
            window.location.href = "login.html";
        }
    };


    // Inicializa el carrito y los botones al cargar la página
    actualizarCarrito();
    mostrarLibrosActualizados();

}