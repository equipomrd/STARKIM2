
const formularioRegistro = document.getElementById("registroForm");

formularioRegistro.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;

    // Comprobar contraseñas
    if (password !== confirmar) {
        alert("Las contraseñas no coinciden.");
        return;
    }

    // Comprobar longitud de contraseña
    if (password.length < 8) {
        alert("La contraseña debe tener al menos 8 caracteres.");
        return;
    }

    // Obtener usuarios guardados
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    // Comprobar si el número de control ya existe
    const existe = usuarios.some(usuario =>
        usuario.control === control
    );

    if (existe) {
        alert("El número de control ya está registrado.");
        return;
    }

    // Crear nuevo usuario
    const nuevoUsuario = {
        nombre: nombre,
        control: control,
        password: password
    };

    // Guardar usuario
    usuarios.push(nuevoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // Enviar aviso de registro exitoso
    window.location.href = "login.html?registro=exitoso";

});
