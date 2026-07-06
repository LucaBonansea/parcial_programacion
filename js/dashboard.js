const productos_container = document.querySelector(".productos-container");
const btn1 = document.querySelector(".btn-todos");
const btn2 = document.querySelector(".btn-men");
const btn3 = document.querySelector(".btn-woman");
const btn4 = document.querySelector(".btn-jewelry");
const btn5 = document.querySelector(".btn-electronics");
const input = document.querySelector(".search-input");
const cantidad = document.querySelector(".cart-count");
const precio_total = document.querySelector(".saldo");
const list_added_prod = document.querySelector(".list-added-prod");
const precio_total1 = document.querySelector(".saldo1");

let cantidad_value = 0;
let price_total = 0;


async function obtenerProductos() {
  try {
    const respuesta = await fetch("https://fakestoreapi.com/products");
    if (!respuesta.ok) throw new Error("Error al obtener los productos");
    const productos = await respuesta.json();

    productos.forEach(producto => {
      const tarjeta = document.createElement("div");
      tarjeta.classList.add("tarjeta-style");
      tarjeta.dataset.title = producto.title;
      tarjeta.dataset.categoria = producto.category;

      const titulo = document.createElement("h1");
      titulo.textContent = producto.title;

      const img = document.createElement("img");
      img.classList.add("imagen-style");
      img.src = producto.image;

      const precio = document.createElement("p");
      precio.textContent = `$${producto.price}`;

      const boton = document.createElement("button");
      boton.textContent = "Agregar al carrito";
      boton.classList.add("boton-style");

      tarjeta.appendChild(titulo);
      tarjeta.appendChild(img);
      tarjeta.appendChild(precio);

      

      boton.addEventListener('click', (event) =>{
        const list_tarjeta = document.createElement("div");
        list_tarjeta.classList.add("added-prod");

        const list_img = document.createElement("img");
        list_img.src = producto.image;
        list_img.style.width = "auto";
        list_img.style.height = "30" + "px";

        const desc_container = document.createElement("div");
        desc_container.classList.add("desc");

        const list_title = document.createElement("h3");
        list_title.textContent = producto.title.split(" ").slice(0, 2).join(" ");

        const list_precio = document.createElement("span");

        list_precio.textContent = producto.price;

        const btn_eliminar = document.createElement("button");
        btn_eliminar.textContent = "Eliminar";

        

        desc_container.appendChild(list_title);
        desc_container.appendChild(list_precio);

        list_tarjeta.appendChild(list_img);
        list_tarjeta.append(desc_container);
        list_tarjeta.appendChild(btn_eliminar);

        list_added_prod.appendChild(list_tarjeta);

        btn_eliminar.addEventListener('click', function(event){
          cantidad_value--;
          price_total-=producto.price;

          cantidad.textContent = cantidad_value;
          precio_total.textContent = price_total.toFixed(2);
          precio_total1.textContent = price_total.toFixed(2);
          console.log("Se ha eliminado correctamente!");  
          list_tarjeta.remove();

        })


        cantidad_value++;
        price_total+=producto.price;
        cantidad.textContent = cantidad_value;
        precio_total.textContent = price_total.toFixed(2);
        precio_total1.textContent = price_total.toFixed(2);
      });

      tarjeta.appendChild(boton);

      productos_container.appendChild(tarjeta);
    });

  

    configurarFiltros();
  } catch (error) {
    console.error(error);
  }
}

function obtenerTarjetas() {
  return productos_container.querySelectorAll(".tarjeta-style");
}

input.addEventListener('input', function (event) {
    const texto = (input.value).trim().toLowerCase();
    obtenerTarjetas().forEach(tarjeta => {
    const tituloElem = tarjeta.querySelector('h1');
    let title = "";

    if (tarjeta.dataset.title) {
        title = tarjeta.dataset.title;
    } 

    title = title.toLowerCase();
        if (title.includes(texto)) {
        tarjeta.style.display = "";
    } else {
        tarjeta.style.display = "none";
    }
  });
});

function configurarFiltros() {
  btn1.addEventListener('click', function(event) {
    event.preventDefault();
    obtenerTarjetas().forEach(tarjeta => {
      tarjeta.style.display = "block";
    });
  });

  btn2.addEventListener('click', function(event) {
    event.preventDefault();
    filtrar_por_categoria("men's clothing");
  });

  btn3.addEventListener('click', function(event) {
    event.preventDefault();
    filtrar_por_categoria("women's clothing");
  });

  btn4.addEventListener('click', function(event) {
    event.preventDefault();
    filtrar_por_categoria("jewelery");
  });

  btn5.addEventListener('click', function(event) {
    event.preventDefault();
    filtrar_por_categoria("electronics");
  });
}

function filtrar_por_categoria(categoria_seleccionada) {
  obtenerTarjetas().forEach(tarjeta => {
    if(tarjeta.dataset.categoria === categoria_seleccionada) {
      tarjeta.style.display = "block";
    } else {
      tarjeta.style.display = "none";
    }
  });
}



obtenerProductos();
