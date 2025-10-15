// --- INTERFACE SIMULADA: clase base abstracta ProductoBase ---
class ProductoBase {
  constructor(id, nombre, descripcion, precio, imagen) {
    if (new.target === ProductoBase) {
      throw new Error("No se puede instanciar ProductoBase directamente");
    }
    this.id = id;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.precio = precio;
    this.imagen = imagen;
  }

  // Método que debe implementar cada subclase (polimorfismo)
  getDescripcionCompleta() {
    throw new Error("Debe implementar getDescripcionCompleta");
  }
}

// --- HERENCIA: Clases hijas de ProductoBase ---

class Laptop extends ProductoBase {
  constructor(id, nombre, descripcion, precio, imagen, procesador, ram, almacenamiento) {
    super(id, nombre, descripcion, precio, imagen);
    this.procesador = procesador;
    this.ram = ram;
    this.almacenamiento = almacenamiento;
  }
  getDescripcionCompleta() {
    return `${this.descripcion} | Procesador: ${this.procesador} | RAM: ${this.ram} | Almacenamiento: ${this.almacenamiento}`;
  }
}

class Smartphone extends ProductoBase {
  constructor(id, nombre, descripcion, precio, imagen, pantalla, almacenamiento, conectividad) {
    super(id, nombre, descripcion, precio, imagen);
    this.pantalla = pantalla;
    this.almacenamiento = almacenamiento;
    this.conectividad = conectividad;
  }
  getDescripcionCompleta() {
    return `${this.descripcion} | Pantalla: ${this.pantalla} | Almacenamiento: ${this.almacenamiento} | ${this.conectividad}`;
  }
}

class Accesorio extends ProductoBase {
  constructor(id, nombre, descripcion, precio, imagen, tipo) {
    super(id, nombre, descripcion, precio, imagen);
    this.tipo = tipo;
  }
  getDescripcionCompleta() {
    return `${this.descripcion} | Tipo: ${this.tipo}`;
  }
}

// --- PRODUCTOS usando las clases hijas ---

const PRODUCTS = [
  new Laptop('l1', 'Laptop Ultra 14', 'Portátil liviana', 2499.00, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop', 'Intel i5', '8GB', '256GB SSD'),
  new Smartphone('p1', 'Smartphone X10', 'Celular potente', 1499.00, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop', '6.5 pulgadas', '128GB', '5G'),
  new Accesorio('a1', 'Auriculares Pro', 'Auriculares inalámbricos', 299.00, 'https://http2.mlstatic.com/D_NQ_NP_631240-MLA48697556561_122021-O.webp', 'Bluetooth'),
  new Accesorio('m1', 'Monitor 24" FHD', 'Monitor gaming', 799.00, 'https://www.lg.com/content/dam/channel/wcms/pa/images/monitores/24mk430h-b_awp_esps_pa_c/gallery/large01.jpg', 'Pantalla'),
  new Accesorio('k1', 'Teclado Mecánico', 'Teclado RGB', 199.00, 'https://m.media-amazon.com/images/I/71FSIp+tDNL._AC_SL1500_.jpg', 'Periférico'),
  new Laptop('r1', 'Laptop HP OmniBook 5', 'Alta performance', 2699.00, 'https://pe-files.hptiendaenlinea.com/promo/hp_pe_w04-082525_nb-cons-omni-16ba1051la_promo_01.jpg', 'Intel i5', '16GB', '512GB SSD'),
  new Accesorio('d1', 'HP Smart Tank 720', 'Impresora multifuncional', 759.00, 'https://pe-files.hptiendaenlinea.com/promo/hp_pe_q4-w02-080225_pt-cons-stank-720_promo-01.jpg', 'Impresora'),
  new Accesorio('g1', 'Tinta HP GT53 Negra', 'Cartucho tinta negra', 45.00, 'https://pe-media.hptiendaenlinea.com/catalog/product/cache/314dec89b3219941707ad62ccc90e585/1/v/1vv22al_imagenprincipalsintexto.jpg', 'Cartucho tinta'),
];

// --- VARIABLES PARA CARRITO Y REFERENCIAS DOM (igual que antes) ---

let carrito = {};

const productsContainer = document.getElementById('products');
const cartPanel = document.getElementById('cartPanel');
const cartList = document.getElementById('cartList');
const subtotalEl = document.getElementById('subtotal');
const openCartBtn = document.getElementById('openCart');
const closeCartBtn = document.getElementById('closeCart');
const checkoutBtn = document.getElementById('checkout');
const searchInput = document.getElementById('search');

// --- FUNCIONES EXISTENTES ---

function mostrarProductos(lista) {
  productsContainer.innerHTML = '';
  lista.forEach(producto => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
      <p>${producto.getDescripcionCompleta()}</p>  <!-- Aquí uso polimorfismo -->
      <div><strong>S/ ${producto.precio.toFixed(2)}</strong></div>
      <button class="btn btn-add" data-id="${producto.id}">Agregar al carrito</button>
    `;
    productsContainer.appendChild(card);
  });
  agregarEventoBotones();
}

function agregarEventoBotones() {
  const btnsAgregar = document.querySelectorAll('.btn-add');
  btnsAgregar.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      agregarAlCarrito(id);
    });
  });
}

function agregarAlCarrito(id) {
  if(carrito[id]) {
    carrito[id].cantidad++;
  } else {
    const producto = PRODUCTS.find(p => p.id === id);
    carrito[id] = {
      ...producto,
      cantidad: 1
    };
  }
  actualizarCarrito();
}

function actualizarCarrito() {
  const totalItems = Object.values(carrito).reduce((acc, item) => acc + item.cantidad, 0);
  openCartBtn.textContent = `Carrito (${totalItems})`;

  cartList.innerHTML = '';
  Object.values(carrito).forEach(item => {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}">
      <div>
        <div>${item.nombre}</div>
        <div class="muted">S/ ${item.precio.toFixed(2)} x ${item.cantidad} = S/ ${(item.precio * item.cantidad).toFixed(2)}</div>
        <div class="controls">
          <button class="btn-decrease" data-id="${item.id}">-</button>
          <button class="btn-increase" data-id="${item.id}">+</button>
          <button class="btn-remove" data-id="${item.id}">Eliminar</button>
        </div>
      </div>
    `;
    cartList.appendChild(cartItem);
  });

  const subtotal = Object.values(carrito).reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  subtotalEl.textContent = `S/ ${subtotal.toFixed(2)}`;

  agregarEventosCarrito();
}

function agregarEventosCarrito() {
  const btnsIncrease = cartList.querySelectorAll('.btn-increase');
  const btnsDecrease = cartList.querySelectorAll('.btn-decrease');
  const btnsRemove = cartList.querySelectorAll('.btn-remove');

  btnsIncrease.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      carrito[id].cantidad++;
      actualizarCarrito();
    });
  });

  btnsDecrease.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      if (carrito[id].cantidad > 1) {
        carrito[id].cantidad--;
      } else {
        delete carrito[id];
      }
      actualizarCarrito();
    });
  });

  btnsRemove.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      delete carrito[id];
      actualizarCarrito();
    });
  });
}

// Abrir y cerrar carrito
openCartBtn.addEventListener('click', () => {
  cartPanel.classList.add('open');
  cartPanel.setAttribute('aria-hidden', 'false');
});
closeCartBtn.addEventListener('click', () => {
  cartPanel.classList.remove('open');
  cartPanel.setAttribute('aria-hidden', 'true');
});

// Funcionalidad de búsqueda
searchInput.addEventListener('input', () => {
  const texto = searchInput.value.toLowerCase();
  const filtrados = PRODUCTS.filter(p => p.nombre.toLowerCase().includes(texto) || p.descripcion.toLowerCase().includes(texto));
  mostrarProductos(filtrados);
});

// Finalizar compra
checkoutBtn.addEventListener('click', () => {
  if (Object.keys(carrito).length === 0) {
    alert('Tu carrito está vacío.');
    return;
  }
  alert('Gracias por tu compra!');
  carrito = {};
  actualizarCarrito();
  cartPanel.classList.remove('open');
  cartPanel.setAttribute('aria-hidden', 'true');
});

// --- INICIALIZACIÓN ---
mostrarProductos(PRODUCTS);
actualizarCarrito();
