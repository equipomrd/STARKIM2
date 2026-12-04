// Obtiene el formulario de inicio de sesión.
const formulario = document.getElementById("loginform");

// Detecta cuando el usuario intenta iniciar sesión.
formulario.addEventListener("submit", function(event){

    // Evita que la página se recargue al enviar el formulario.
    event.preventDefault();

    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;

    // Recupera los usuarios registrados en localStorage.
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    // Busca un usuario con el número de control y contraseña correctos.
    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.control === control &&
        usuario.password === password
    );

    if (usuarioEncontrado) {

        // Muestra un mensaje de bienvenida.
        alert("Welcome, " + usuarioEncontrado.nombre + "!");

        // Guarda la sesión del usuario actual.
        sessionStorage.setItem(
            "usuarioActivo",
            usuarioEncontrado.control
        );

        // Redirige a la página principal.
        window.location.href = "inicio.html";

    } else {
        // Informa si los datos ingresados son incorrectos.
        alert("Incorrect student ID or password.");
    }
});