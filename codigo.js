const productos = [
  { id: 1, nombre: "Mochila guajira Valle", precio: 450000, imagen: "2.webp", categoria: "Bisutería y accesorios" },
  { id: 2, nombre: "Mochila guajira Agua", precio: 145000, imagen: "3.jpg", categoria: "Bisutería y accesorios" },
  { id: 3, nombre: "Mochila guajira Dule", precio: 700000, imagen: "4.jpg", categoria: "Bisutería y accesorios" },
  { id: 4, nombre: "Mochila guajira Gira", precio: 250000, imagen: "21.jpg", categoria: "Bisutería y accesorios" },
  { id: 5, nombre: "Sombrero cachemira", precio: 350000, imagen: "som1.jpg", categoria: "Bisutería y accesorios" },
  { id: 6, nombre: "Collar en filigrana", precio: 150000, imagen: "collar1.webp", categoria: "Bisutería y accesorios" },
  { id: 7, nombre: "Sombrero cachemira", precio: 500000, imagen: "som2.webp", categoria: "Bisutería y accesorios" },
  { id: 8, nombre: "Collar artesanal Melli", precio: 600000, imagen: "collar2.jpg", categoria: "Bisutería y accesorios" },
  { id: 9, nombre: "Hamaca Truzz", precio: 300000, imagen: "ham1.webp", categoria: "Decoración del hogar" },
  { id: 10, nombre: "Hamaca Rlluy", precio: 400000, imagen: "ham2.webp", categoria: "Decoración del hogar" },
  { id: 11, nombre: "Artesanías de Boyacá", precio: 250000, imagen: "hogar3.jpg", categoria: "Decoración del hogar" },
  { id: 12, nombre: "Estera artesanal", precio: 100000, imagen: "hogar2.jpg", categoria: "Decoración del hogar" },
  { id: 13, nombre: "Tortuga en madera Sangre", precio: 150000, imagen: "hogar1.jpg", categoria: "Decoración del hogar" },
  { id: 14, nombre: "Set de cucharas rusticas", precio: 50000, imagen: "cocina5.webp", categoria: "Mesa y cocina" },
  { id: 15, nombre: "Olla Terracota", precio: 100000, imagen: "cocina2.webp", categoria: "Mesa y cocina" },
  { id: 16, nombre: "Mortero", precio: 30000, imagen: "cocina1.jpg", categoria: "Mesa y cocina" },
  { id: 17, nombre: "Wok en madera", precio: 120000, imagen: "cocina3.webp", categoria: "Mesa y cocina" },
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function actualizarCarrito() {
  const contenedor = document.getElementById("carrito");
  const total = document.getElementById("total");
  if (!contenedor) return;

  contenedor.innerHTML = "";
  carrito.forEach(p => {
    const item = document.createElement("div");
    item.innerHTML = `
      <span>${p.nombre} - $${p.precio.toLocaleString()}</span>
      <button onclick="eliminarDelCarrito(${p.id})">❌</button>
    `;
    contenedor.appendChild(item);
  });

  if (total) total.textContent = carrito.reduce((acc, p) => acc + p.precio, 0).toLocaleString();
}

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  if (!producto) {
    alert('Producto no encontrado');
    return;
  }
  carrito.push(producto);
  guardarCarrito();
  actualizarCarrito();
  actualizarContadorCarrito();
  alert(`${producto.nombre} agregado al carrito 🛍️`);
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(p => p.id !== id);
  guardarCarrito();
  actualizarCarrito();
  actualizarContadorCarrito();
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  actualizarCarrito();
  actualizarContadorCarrito();
}

function actualizarContadorCarrito() {
  const contador = document.getElementById("contador-carrito");
  if (contador) contador.textContent = carrito.length;
}

function mostrarProductos() {
  const contenedor = document.getElementById("lista-productos");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  const urlParams = new URLSearchParams(window.location.search);
  const categoriaSeleccionada = urlParams.get('categoria');

  let productosFiltrados = productos;

  if (categoriaSeleccionada) {
    productosFiltrados = productos.filter(p => 
      p.categoria.toLowerCase().trim() === decodeURIComponent(categoriaSeleccionada).toLowerCase().trim()
    );
  }

  if (productosFiltrados.length === 0) {
    contenedor.innerHTML = `
      <p>No se encontraron productos en la categoría: ${categoriaSeleccionada}</p>
      <p>Categorías disponibles: ${[...new Set(productos.map(p => p.categoria))].join(', ')}</p>
    `;
    return;
  }

  productosFiltrados.forEach(p => {
    const item = document.createElement("div");
    item.classList.add("producto");
    item.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}" width="200">
      <h3>${p.nombre}</h3>
      <p>Precio: $${p.precio.toLocaleString()}</p>
      <button onclick="agregarAlCarrito(${p.id})">Agregar al carrito</button>
    `;
    contenedor.appendChild(item);
  });
}

window.onload = () => {
  mostrarProductos();
  actualizarCarrito();
  actualizarContadorCarrito();

  const botonVaciar = document.getElementById("vaciar-carrito");
  if (botonVaciar) {
    botonVaciar.addEventListener("click", () => {
      if (confirm("¿Estás seguro de que deseas vaciar el carrito?")) {
        vaciarCarrito();
      }
    });
  }
};
