document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registroForm");
  const mensaje = document.getElementById("mensaje");
  const inputs = document.querySelectorAll("#nombre, #correo, #password, #confirmar");
  inputs.forEach(input => {
    input.addEventListener("input", () => {
      mensaje.textContent = "";
    });
  });
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nombre = document.getElementById("nombre").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const password = document.getElementById("password").value;
      const confirmar = document.getElementById("confirmar").value;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(correo)) {
        mensaje.textContent = "El correo electrónico no es válido.";
        mensaje.style.color = "red";
        return;
      }
      if (password !== confirmar) {
        mensaje.textContent = "Las contraseñas no coinciden.";
        mensaje.style.color = "red";
        return;
      }
      if (password.length < 6) {
        mensaje.textContent = "La contraseña debe tener al menos 6 caracteres.";
        mensaje.style.color = "red";
        return;
      }
      mensaje.textContent = "Registro exitoso. Bienvenido " + nombre + "!";
      mensaje.style.color = "green";
      form.reset();
    });
  }
});

