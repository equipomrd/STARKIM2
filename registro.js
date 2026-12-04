// Obtiene el formulario de registro.
const formularioRegistro = document.getElementById("registroForm");

// Detecta cuando se envía el formulario.
formularioRegistro.addEventListener("submit", function(event) {
    // Evita que la página se recargue.
    event.preventDefault();

    // Obtiene los datos ingresados por el usuario.
    const nombre = document.getElementById("nombre").value.trim();
    const apellidoP = document.getElementById("apellidoP").value.trim();
    const apellidoM = document.getElementById("apellidoM").value.trim();
    const control = document.getElementById("control").value.trim();
    const semestre = document.getElementById("semestre").value;
    const turno = document.getElementById("turno").value;
    const especialidad = document.getElementById("especialidad").value.trim();
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;

    // Verifica que ambas contraseñas sean iguales.
    if (password !== confirmar) {
        alert("Passwords do not match.");
        return;
    }

    // Comprueba que la contraseña tenga al menos 8 caracteres.
    if (password.length < 8) {
        alert("The password must contain at least 8 characters.");
        return;
    }

    // Recupera los usuarios registrados.
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    // Comprueba si el número de control ya está registrado.
    const existe = usuarios.some(usuario =>
        usuario.control === control
    );

    if (existe) {
        alert("This student ID is already registered.");
        return;
    }

    // Crea el objeto con los datos del nuevo usuario.
    const nuevoUsuario = {
        nombre: nombre,
        apellidoP: apellidoP,
        apellidoM: apellidoM,
        control: control,
        semestre: semestre,
        turno: turno,
        especialidad: especialidad,
        password: password
    };

    // Agrega el nuevo usuario a la lista.
    usuarios.push(nuevoUsuario);

    // Guarda la lista actualizada en localStorage.
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // Muestra un mensaje de registro exitoso.
    alert("Registration successful!");

    // Redirige al usuario a la página de inicio de sesión.
    window.location.href = "login.html";
});