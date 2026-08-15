let carrito = [];

const botones = document.querySelectorAll(".agregar");
const listaCarrito = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");
const botonWhatsApp = document.getElementById("enviar-pedido");

const telefono = "541137014615";


// ==============================
// AGREGAR PRODUCTOS AL CARRITO
// ==============================

botones.forEach(function (boton) {

    boton.addEventListener("click", function () {

        let nombre = boton.getAttribute("data-nombre");
        let precio = Number(boton.getAttribute("data-precio"));

        let productoExistente = carrito.find(function (producto) {
            return producto.nombre === nombre;
        });

        if (productoExistente) {

            productoExistente.cantidad++;

        } else {

            carrito.push({
                nombre: nombre,
                precio: precio,
                cantidad: 1
            });

        }

        mostrarCarrito();

    });

});


// ==============================
// MOSTRAR CARRITO
// ==============================

function mostrarCarrito() {

    if (!listaCarrito || !totalElemento) {
        return;
    }

    listaCarrito.innerHTML = "";

    let total = 0;

    carrito.forEach(function (producto, indice) {

        let contenedor = document.createElement("div");

        contenedor.classList.add("item-carrito");

        let texto = document.createElement("p");

        texto.textContent =
            producto.nombre +
            " x" +
            producto.cantidad +
            " - $" +
            (producto.precio * producto.cantidad);

        let sumar = document.createElement("button");

        sumar.textContent = "+";

        sumar.onclick = function () {

            producto.cantidad++;

            mostrarCarrito();

        };

        let restar = document.createElement("button");

        restar.textContent = "-";

        restar.onclick = function () {

            producto.cantidad--;

            if (producto.cantidad <= 0) {

                carrito.splice(indice, 1);

            }

            mostrarCarrito();

        };

        contenedor.appendChild(texto);
        contenedor.appendChild(sumar);
        contenedor.appendChild(restar);

        listaCarrito.appendChild(contenedor);

        total += producto.precio * producto.cantidad;

    });


    if (carrito.length === 0) {

        listaCarrito.innerHTML = "<p>Tu carrito está vacío</p>";

    }

    totalElemento.textContent = "Total: $" + total;

}


// ==============================
// ENVIAR PEDIDO POR WHATSAPP
// ==============================

if (botonWhatsApp) {

    botonWhatsApp.addEventListener("click", function (e) {

        e.preventDefault();

        if (carrito.length === 0) {

            alert("El carrito está vacío");

            return;

        }

        let mensaje =
            "Hola! Quiero hacer un pedido en Kiosco La Gitana:\n\n";

        carrito.forEach(function (producto) {

            mensaje +=
                producto.nombre +
                " x" +
                producto.cantidad +
                " - $" +
                (producto.precio * producto.cantidad) +
                "\n";

        });

        let total = carrito.reduce(function (acumulado, producto) {

            return acumulado +
                (producto.precio * producto.cantidad);

        }, 0);

        mensaje += "\nTotal: $" + total;

        window.open(
            "https://wa.me/" +
            telefono +
            "?text=" +
            encodeURIComponent(mensaje),
            "_blank"
        );

    });

}


// ==============================
// BUSCADOR
// ==============================

const buscador = document.getElementById("buscar");

if (buscador) {

    buscador.addEventListener("input", function () {

        let texto = buscador.value.toLowerCase().trim();

        let productos =
            document.querySelectorAll(".producto");

        productos.forEach(function (producto) {

            let contenido =
                producto.innerText.toLowerCase();

            if (contenido.includes(texto)) {

                producto.style.display = "";

            } else {

                producto.style.display = "none";

            }

        });

    });

}


// ==============================
// SLIDER
// ==============================

const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {

    let indiceSlide = 0;

    setInterval(function () {

        slides[indiceSlide].classList.remove("activo");

        indiceSlide++;

        if (indiceSlide >= slides.length) {

            indiceSlide = 0;

        }

        slides[indiceSlide].classList.add("activo");

    }, 3000);

}