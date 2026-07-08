const usuario = document.querySelector(".user-input");
const contra = document.querySelector(".contra-input");
const boton = document.querySelector(".continuar-login");

boton.addEventListener('click', function(event){
    event.preventDefault();
    console.log(usuario.value, contra.value);
    login(usuario.value, contra.value);
})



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

        console.log(datos);

        const token = localStorage.getItem("token");

        if (token) {
            window.location.href = "dashboard.html";
        }

    } catch (error) {
        console.error(error);
    }
}