// Captura los elementos del formulario de inicio de sesión
// Persona 1: aquí se capturan los campos del formulario y el botón para iniciar el login, o sea, se preparan los elementos que 
// el usuario va a usar para entrar al sistema.
const usuario = document.querySelector(".user-input");
const contra = document.querySelector(".contra-input");
const boton = document.querySelector(".continuar-login");
const main_container = document.querySelector(".main-container");
const token = localStorage.getItem("token");

// Si ya hay un token guardado, redirige al dashboard
if (token) {
  window.location.href = "dashboard.html";
}

boton.addEventListener('click', function(event){
    event.preventDefault();
    console.log(usuario.value, contra.value);
    login(usuario.value, contra.value);
})



// Persona 2: aquí se envía el usuario y la contraseña a la API para autenticar la sesión. Si todo sale bien, se guarda el 
// token y se redirige al dashboard.
async function login(usuario, contra) {
    try {
        const respuesta = await fetch("https://fakestoreapi.com/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: usuario,
                password: contra
            })
        });

        if (!respuesta.ok) {
            throw new Error("Usuario o contraseña incorrectos");
        }

        const datos = await respuesta.json();

        localStorage.setItem("token", datos.token);
        localStorage.setItem("usuario", usuario);
        

        console.log(datos);

        const token = localStorage.getItem("token");

        if (token) {
          window.location.href = "dashboard.html";
        }

    } catch (error) {
        console.error(error);

        mostrarNotificacion("Error", "Usuario o contraseña incorrectos!");
    }
}

// Muestra mensajes visuales para errores o acciones del usuario
// Persona 3: aquí se muestran mensajes de error o confirmación cuando algo sale mal o cuando la acción se realiza correctamente,
// para que el usuario sepa qué pasó.
function mostrarNotificacion(titulo, mensaje) {
  // Elimina una notificación anterior si existe
  const anterior = document.querySelector(".notification");
  if (anterior) {
    anterior.remove();
  }

  const notificacion = document.createElement("div");
  notificacion.className = "notification";

  notificacion.innerHTML = `
    <div class="notification__icon"></div>

    <div class="notification__body">
      <h2 class="notification__header">${titulo}</h2>
      <p class="notification__text">${mensaje}</p>
    </div>

    <div class="notification__action">
      <button class="button" aria-label="Cerrar">
        <span aria-hidden="true">✕</span>
      </button>
    </div>
  `;

  main_container.appendChild(notificacion);

  // Botón para cerrar
  notificacion.querySelector(".button").addEventListener("click", () => {
    notificacion.remove();
  });

  // Se elimina automáticamente después de 4 segundos
  setTimeout(() => {
    notificacion.remove();
  }, 4000);
}
