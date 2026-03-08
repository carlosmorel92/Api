const API_URL = "https://fakestoreapi.com/products";

async function obtenerProductos() {
    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Error al obtener productos");
        }

        const productos = await response.json();
        return productos;

    } catch (error) {
        console.error("Error:", error);
        return [];
    }
}


function mostrarCatalogo(productos) {

    const catalogo = document.getElementById("catalogo");
    catalogo.innerHTML = "";

    productos.forEach(producto => {

        catalogo.innerHTML += `
        <div class="col-md-3 mb-4">
            <div class="card h-100">
                <img src="${producto.image}" class="card-img-top p-3" style="height:200px; object-fit:contain;">
                <div class="card-body">
                    <h6 class="card-title">${producto.title}</h6>
                    <p class="text-primary fw-bold">$${producto.price}</p>
                    <button class="btn btn-dark btn-sm"
                    onclick="mostrarDetalles(${producto.id})">
                    Ver Detalles
                    </button>
                </div>
            </div>
        </div>
        `;
    });
}


function mostrarOfertas(productos) {

    const ofertas = document.getElementById("ofertas");
    ofertas.innerHTML = "";

    const indices = [0,3,6];

    indices.forEach(i => {

        const producto = productos[i];

        ofertas.innerHTML += `
        <div class="col-md-4 mb-4">
            <div class="card border-danger h-100">

                <span class="badge bg-danger position-absolute m-2">
                Oferta
                </span>

                <img src="${producto.image}" class="card-img-top p-3" style="height:200px; object-fit:contain;">

                <div class="card-body">
                    <h6>${producto.title}</h6>
                    <p class="text-danger fw-bold">$${producto.price}</p>

                    <button class="btn btn-outline-danger btn-sm"
                    onclick="mostrarDetalles(${producto.id})">
                    Ver Detalles
                    </button>
                </div>

            </div>
        </div>
        `;
    });

}


function mostrarCarrusel(productos) {

    const carrusel = document.getElementById("carrusel");

    const randomProductos = productos
        .sort(() => 0.5 - Math.random())
        .slice(0,3);

    let slides = "";

    randomProductos.forEach((producto, index) => {

        slides += `
        <div class="carousel-item ${index === 0 ? "active" : ""}">
            <div class="text-center">
                <img src="${producto.image}" style="height:300px; object-fit:contain;">
                <h5 class="mt-3">${producto.title}</h5>
                <button class="btn btn-primary"
                onclick="mostrarDetalles(${producto.id})">
                Ver Detalles
                </button>
            </div>
        </div>
        `;
    });

    carrusel.innerHTML = `
    <div id="carouselProductos" class="carousel slide">

        <div class="carousel-inner">
            ${slides}
        </div>

        <button class="carousel-control-prev" type="button"
        data-bs-target="#carouselProductos" data-bs-slide="prev">

        <span class="carousel-control-prev-icon"></span>

        </button>

        <button class="carousel-control-next" type="button"
        data-bs-target="#carouselProductos" data-bs-slide="next">

        <span class="carousel-control-next-icon"></span>

        </button>

    </div>
    `;
}


async function mostrarDetalles(idProducto) {

    try {

        const response = await fetch(`${API_URL}/${idProducto}`);
        const producto = await response.json();

        const modalContenido = document.getElementById("modalContenido");

        modalContenido.innerHTML = `
        <div class="row">

            <div class="col-md-5 text-center">
                <img src="${producto.image}" style="height:300px; object-fit:contain;">
            </div>

            <div class="col-md-7">

                <h4>${producto.title}</h4>

                <p>${producto.description}</p>

                <p><strong>Precio:</strong> $${producto.price}</p>

                <p><strong>Categoría:</strong> ${producto.category}</p>

                <p><strong>Rating:</strong> ⭐ ${producto.rating.rate}
                (${producto.rating.count} reviews)</p>

            </div>

        </div>
        `;

        const modal = new bootstrap.Modal(document.getElementById("modalProducto"));
        modal.show();

    } catch (error) {
        console.error("Error cargando detalles", error);
    }

}


async function inicializar() {

    const productos = await obtenerProductos();

    mostrarCatalogo(productos);
    mostrarOfertas(productos);
    mostrarCarrusel(productos);

}

document.addEventListener("DOMContentLoaded", inicializar);