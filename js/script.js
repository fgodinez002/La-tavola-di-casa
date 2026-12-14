
// ========================================
// ICONOS DE LUCIDE
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }
});


// ========================================
// REPRODUCIR VIDEOS
// ========================================

const videoCards = document.querySelectorAll("[data-video-card]");
const hoverAvailable = window.matchMedia("(hover: hover) and (pointer: fine)");

function updateVideoButton(card, isPlaying) {
  const toggleButton = card.querySelector("[data-video-toggle]");
  const toggleText = card.querySelector("[data-toggle-text]");
  const toggleIcon = card.querySelector("[data-toggle-icon]");

  if (!toggleButton || !toggleText || !toggleIcon) return;

  toggleButton.setAttribute("aria-pressed", String(isPlaying));
  toggleButton.setAttribute(
    "aria-label",
    isPlaying ? "Pausar video" : "Reproducir video"
  );

  toggleText.textContent = isPlaying ? "Pausar video" : "Reproducir video";
  toggleIcon.textContent = isPlaying ? "Ⅱ" : "▶";
}

async function playCardVideo(card) {
  const video = card.querySelector("[data-hover-video]");
  if (!video) return;

  try {
    video.muted = true;
    await video.play();
    card.classList.add("is-playing");
    updateVideoButton(card, true);
  } catch (error) {
    console.warn("No se pudo iniciar el video:", error);
    updateVideoButton(card, false);
  }
}

function pauseCardVideo(card) {
  const video = card.querySelector("[data-hover-video]");
  if (!video) return;

  video.pause();

  try {
    video.currentTime = 0;
  } catch (error) {
    // El video puede no tener todavía sus metadatos.
  }

  card.classList.remove("is-playing");
  updateVideoButton(card, false);
}

videoCards.forEach((card) => {
  const video = card.querySelector("[data-hover-video]");
  const toggleButton = card.querySelector("[data-video-toggle]");

  if (!video) return;

  updateVideoButton(card, false);

  card.addEventListener("pointerenter", (event) => {
    if (hoverAvailable.matches && event.pointerType === "mouse") {
      playCardVideo(card);
    }
  });

  card.addEventListener("pointerleave", (event) => {
    if (hoverAvailable.matches && event.pointerType === "mouse") {
      pauseCardVideo(card);
    }
  });

  if (toggleButton) {
    toggleButton.addEventListener("click", () => {
      if (video.paused) {
        playCardVideo(card);
      } else {
        video.pause();
        card.classList.remove("is-playing");
        updateVideoButton(card, false);
      }
    });
  }

  video.addEventListener("pause", () => {
    if (video.currentTime > 0 && !hoverAvailable.matches) {
      card.classList.remove("is-playing");
      updateVideoButton(card, false);
    }
  });
}); // ESTE CIERRE ES NECESARIO


// ========================================
// MENÚ DE COMIDA LA TAVOLA DI CASA
// 6 PASTAS, 6 PIZZAS, 6 POSTRES Y 6 BEBIDAS
// ========================================

const menuLatavoladicasa = [

  // ==================== PASTAS ====================

  {
    id: 1,
    nombre: "Spaghetti a la Boloñesa",
    categoria: "pastas",
    etiqueta: "Pastas",
    image: "img/1.jpg",
    descripcion: "Spaghetti con salsa boloñesa preparada con carne molida, tomate y especias italianas.",
    precio: 145
  },
  {
    id: 2,
    nombre: "Fettuccine Alfredo",
    categoria: "pastas",
    etiqueta: "Pastas",
    image: "img/2.jpg",
    descripcion: "Pasta fettuccine bañada en cremosa salsa Alfredo con queso parmesano.",
    precio: 155
  },
  {
    id: 3,
    nombre: "Penne al Pesto",
    categoria: "pastas",
    etiqueta: "Pastas",
    image: "img/3.jpg",
    descripcion: "Penne acompañado de salsa pesto de albahaca, aceite de oliva y queso parmesano.",
    precio: 150
  },
  {
    id: 4,
    nombre: "Lasagna Tradicional",
    categoria: "pastas",
    etiqueta: "Pastas",
    image: "img/4.jpg",
    descripcion: "Capas de pasta rellenas de carne molida, salsa de tomate, bechamel y queso gratinado.",
    precio: 175
  },
  {
    id: 5,
    nombre: "Spaghetti Carbonara",
    categoria: "pastas",
    etiqueta: "Pastas",
    image: "img/5.jpg",
    descripcion: "Spaghetti con cremosa salsa de queso parmesano, huevo y tocino crujiente.",
    precio: 165
  },
  {
    id: 6,
    nombre: "Ravioles de Queso",
    categoria: "pastas",
    etiqueta: "Pastas",
    image: "img/6.jpg",
    descripcion: "Ravioles rellenos de queso ricotta acompañados de salsa de tomate italiana.",
    precio: 180
  },

  // ==================== PIZZAS ====================

  {
    id: 7,
    nombre: "Pizza Margarita",
    categoria: "pizzas",
    etiqueta: "Pizzas",
    image: "img/7.jpg",
    descripcion: "Pizza tradicional con salsa de tomate, mozzarella fresca, albahaca y aceite de oliva.",
    precio: 165
  },
  {
    id: 8,
    nombre: "Pizza Pepperoni",
    categoria: "pizzas",
    etiqueta: "Pizzas",
    image: "img/8.jpg",
    descripcion: "Pizza artesanal con salsa de tomate, queso mozzarella y pepperoni.",
    precio: 185
  },
  {
    id: 9,
    nombre: "Pizza Cuatro Quesos",
    categoria: "pizzas",
    etiqueta: "Pizzas",
    image: "img/9.jpg",
    descripcion: "Pizza con mozzarella, parmesano, gorgonzola y queso ricotta.",
    precio: 195
  },
  {
    id: 10,
    nombre: "Pizza Jamón Serrano",
    categoria: "pizzas",
    etiqueta: "Pizzas",
    image: "img/10.jpg",
    descripcion: "Pizza con jamón serrano, mozzarella, salsa de tomate y aceite de oliva.",
    precio: 210
  },
  {
    id: 11,
    nombre: "Pizza Hawaiana",
    categoria: "pizzas",
    etiqueta: "Pizzas",
    image: "img/11.jpg",
    descripcion: "Pizza con mozzarella, jamón y trozos de piña.",
    precio: 180
  },
  {
    id: 12,
    nombre: "Pizza Vegetariana",
    categoria: "pizzas",
    etiqueta: "Pizzas",
    image: "img/12.jpg",
    descripcion: "Pizza con champiñones, pimientos, aceitunas, mozzarella y salsa de tomate.",
    precio: 190
  },

  // ==================== POSTRES ====================

  {
    id: 13,
    nombre: "Tiramisú Italiano",
    categoria: "postres",
    etiqueta: "Postres",
    image: "img/13.jpg",
    descripcion: "Postre italiano con capas de soletas, café, crema de mascarpone y cacao.",
    precio: 95
  },
  {
    id: 14,
    nombre: "Panna Cotta",
    categoria: "postres",
    etiqueta: "Postres",
    image: "img/14.jpg",
    descripcion: "Postre cremoso de vainilla acompañado de frutos rojos.",
    precio: 85
  },
  {
    id: 15,
    nombre: "Cannoli Siciliani",
    categoria: "postres",
    etiqueta: "Postres",
    image: "img/15.jpg",
    descripcion: "Crujientes tubos de masa italiana rellenos de crema dulce de ricotta.",
    precio: 90
  },
  {
    id: 16,
    nombre: "Cheesecake de Frutos Rojos",
    categoria: "postres",
    etiqueta: "Postres",
    image: "img/16.jpg",
    descripcion: "Pastel de queso cremoso con base de galleta y cubierta de frutos rojos.",
    precio: 100
  },
  {
    id: 17,
    nombre: "Gelato Italiano",
    categoria: "postres",
    etiqueta: "Postres",
    image: "img/17.jpg",
    descripcion: "Helado italiano artesanal de textura suave y cremosa.",
    precio: 80
  },
  {
    id: 18,
    nombre: "Profiteroles",
    categoria: "postres",
    etiqueta: "Postres",
    image: "img/18.jpg",
    descripcion: "Pequeños profiteroles rellenos de crema y cubiertos con chocolate.",
    precio: 90
  },

  // ==================== BEBIDAS ====================

  {
    id: 19,
    nombre: "Limonada Italiana",
    categoria: "bebidas",
    etiqueta: "Bebidas",
    image: "img/19.jpg",
    descripcion: "Bebida refrescante de limón natural, agua mineral y un toque de menta.",
    precio: 55
  },
  {
    id: 20,
    nombre: "Soda Italiana de Fresa",
    categoria: "bebidas",
    etiqueta: "Bebidas",
    image: "img/20.jpg",
    descripcion: "Bebida gasificada con jarabe de fresa, hielo y agua mineral.",
    precio: 60
  },
  {
    id: 21,
    nombre: "Capuchino",
    categoria: "bebidas",
    etiqueta: "Bebidas",
    image: "img/21.jpg",
    descripcion: "Café espresso italiano con leche vaporizada y espuma cremosa.",
    precio: 65
  },
  {
    id: 22,
    nombre: "Frappé de Mocha",
    categoria: "bebidas",
    etiqueta: "Bebidas",
    image: "img/22.jpg",
    descripcion: "Bebida fría de café, chocolate, leche y hielo con crema batida.",
    precio: 75
  },
  {
    id: 23,
    nombre: "Agua de Frutos Rojos",
    categoria: "bebidas",
    etiqueta: "Bebidas",
    image: "img/23.jpg",
    descripcion: "Bebida natural refrescante preparada con fresas, frambuesas y agua.",
    precio: 50
  },
  {
    id: 24,
    nombre: "Café Espresso",
    categoria: "bebidas",
    etiqueta: "Bebidas",
    image: "img/24.jpg",
    descripcion: "Café italiano intenso preparado con granos de café recién molidos.",
    precio: 45
  }

]; // FIN DEL ARREGLO DEL MENÚ


// ========================================
// FILTRO PARA SELECCIONAR LOS ALIMENTOS
// ========================================

const gridProductos = document.getElementById("La-tavola-di-casa-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


// ========================================
// ELEMENTOS DEL CARRITO
// ========================================

const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-La-tavola-di-casa");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");

let carrito = [];
let categoriaActual = "todos";


// ========================================
// 1. MOSTRAR PRODUCTOS
// ========================================

function renderizarProductos(categoria) {
  if (!gridProductos) return;

  const productosFiltrados =
    categoria === "todos"
      ? menuLatavoladicasa
      : menuLatavoladicasa.filter((item) => item.categoria === categoria);

  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML =
      `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }

  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      const rutaImagen = producto.image || "img/1.jpg";

      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>

          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>

            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>

              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// ========================================
// 2. BOTONES DE CATEGORÍAS
// ========================================

botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });

    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");

    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// ========================================
// 3. FUNCIONES DEL CARRITO
// ========================================

function abrirCarrito() {
  if (!cartDrawer || !cartBackdrop) return;

  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}

function cerrarCarrito() {
  if (!cartDrawer || !cartBackdrop) return;

  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}

function agregarAlCarrito(idProducto) {
  const producto = menuLatavoladicasa.find(
    (item) => item.id === idProducto
  );

  if (!producto) return;

  const existente = carrito.find(
    (item) => item.id === idProducto
  );

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/1.jpg",
      cantidad: 1
    });
  }

  actualizarCarritoUI();
  abrirCarrito();
}

function cambiarCantidad(idProducto, delta) {
  const item = carrito.find(
    (prod) => prod.id === idProducto
  );

  if (!item) return;

  item.cantidad += delta;

  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }

  actualizarCarritoUI();
}

function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter(
    (item) => item.id !== idProducto
  );

  actualizarCarritoUI();
}

function actualizarCarritoUI() {
  if (!cartCount || !cartTotal || !cartItemsContainer) return;

  const totalUnidades = carrito.reduce(
    (acc, item) => acc + item.cantidad,
    0
  );

  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML =
      `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
        <div class="cart-item">
          <img
            class="cart-item__thumb"
            src="${item.image}"
            alt="${item.nombre}"
          />

          <div class="cart-item__info">
            <h4>${item.nombre}</h4>
            <p>$${item.precio} MXN c/u · Subtotal: $${item.precio * item.cantidad} MXN</p>
          </div>

          <div class="cart-item__controls">
            <button
              class="qty-btn"
              type="button"
              aria-label="Disminuir cantidad"
              onclick="cambiarCantidad(${item.id}, -1)"
            >-</button>

            <span>${item.cantidad}</span>

            <button
              class="qty-btn"
              type="button"
              aria-label="Aumentar cantidad"
              onclick="cambiarCantidad(${item.id}, 1)"
            >+</button>

            <button
              class="cart-remove-btn"
              type="button"
              aria-label="Eliminar producto"
              onclick="eliminarDelCarrito(${item.id})"
            >
              <i class="fa-solid fa-trash" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      `
    )
    .join("");
}


// ========================================
// 4. EVENTOS DEL CARRITO
// ========================================

if (cartTrigger) {
  cartTrigger.addEventListener("click", abrirCarrito);
}

if (cartClose) {
  cartClose.addEventListener("click", cerrarCarrito);
}

if (cartBackdrop) {
  cartBackdrop.addEventListener("click", cerrarCarrito);
}

if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}

if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }

    alert(
      `¡Gracias por tu pedido en La Tavola di casa! Total a pagar: ${cartTotal.textContent}`
    );

    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// ========================================
// 5. INICIALIZAR CATÁLOGO
// ========================================

renderizarProductos(categoriaActual);
