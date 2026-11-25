const formularioRegistro = document.getElementById("registroForm");

formularioRegistro.addEventListener("submit", function(event) {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;
    // Validar contraseñas
    if (password !== confirmar) {
        alert("Las contraseñas no coinciden.");
        return;
    }
    if (password.length  <8) {
        alert("La contraseña debe tener al menos 8 caracteres.");
        return;
    }
// Obtener usuarios existentes
const usuarios = JSON.parse(
    localStorage.getItem("usuarios") || "[]"
);
// Verificar duplicados
const existe = usuarios.some(usuario =>
    usuario.control === control ||
    usuario.correo === correo
);
if (existe) {
    alert("El número de control o correo ya está registrado.");
    return;
}
// Crear nuevo usuario
const nuevoUsuario = {
    nombre: nombre,
    control: control,
    password: password
};
usuarios.push(nuevoUsuario);
//guardar en localstorage
localStorage.setItem("usuarios",JSON.stringify(usuarios));
alert("¡Registro exitoso!");
window.location.href = "carrito.html"
});