// Configuración de EmailJS
const EMAILJS_CONFIG = {
    serviceId: 'service_ks8nlmk',
    templateId: 'template_ined4je',
    publicKey: 'WhopLhA_8OuxX93d5'
};

// Inicializar EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey);

// Datos de ejemplo para productos CON IMÁGENES
const PRODUCTS_DATA = [
    {
        id: 1,
        name: "Alternador 12V 120A",
        category: "electrico",
        description: "Alternador de 120 amperios para vehículos con múltiples accesorios eléctricos.",
        price: 189.99,
        stock: 4,
        image: "Alternador 12V 120A.jpg"
    },
    {
        id: 2,
        name: "Amortiguador Delantero",
        category: "suspension",
        description: "Amortiguador de gas para suspensión delantera, compatible con múltiples modelos.",
        price: 65.50,
        stock: 12,
        image: "Amortiguador Delantero.jpg"
    },
    {
        id: 3,
        name: "Batería 12V 60Ah",
        category: "electrico",
        description: "Batería de plomo-ácido de 12 voltios y 60 amperios-hora con garantía de 2 años.",
        price: 129.99,
        stock: 6,
        image: "Batería 12V 60Ah.jpg"
    },
    {
        id: 4,
        name: "Bujías de Iridio",
        category: "motor",
        description: "Bujías de iridio de alto rendimiento para mejor combustión y ahorro de combustible.",
        price: 45.25,
        stock: 25,
        image: "Bujías de Iridio.jpg"
    },
    {
        id: 5,
        name: "Disco de Freno Ventilado",
        category: "frenos",
        description: "Disco de freno ventilado de alta calidad para mejor disipación de calor.",
        price: 78.40,
        stock: 10,
        image: "Disco de Freno Ventilado.jpg"
    },
    {
        id: 6,
        name: "Filtro de Aceite Original",
        category: "motor",
        description: "Filtro de aceite de alta eficiencia para motores de gasolina y diésel.",
        price: 24.99,
        stock: 15,
        image: "Filtro de Aceite Original.jpg"
    },
    {
        id: 7,
        name: "Parachoques Delantero",
        category: "carroceria",
        description: "Parachoques delantero de poliuretano, listo para pintar.",
        price: 245.75,
        stock: 3,
        image: "Parachoques Delantero.jpg"
    },
    {
        id: 8,
        name: "Pastillas de Freno Cerámicas",
        category: "frenos",
        description: "Pastillas de freno cerámicas de alto rendimiento y baja producción de polvo.",
        price: 89.99,
        stock: 8,
        image: "Pastillas de Freno Cerámicas.jpg"
    }
];

// Estado de la aplicación
let appState = {
    cart: [],
    products: [],
    filteredProducts: [],
    currentFilter: 'all',
    apiStatus: 'checking',
    currentPage: 1,
    productsPerPage: 8
};

// Iconos por categoría
const CATEGORY_ICONS = {
    motor: 'fas fa-oil-can',
    frenos: 'fas fa-tachometer-alt',
    suspension: 'fas fa-compress-arrows-alt',
    electrico: 'fas fa-car-battery',
    carroceria: 'fas fa-car'
};

// DOM Elements
const DOM = {
    productsContainer: document.getElementById('products-container'),
    filters: document.querySelectorAll('.filter-btn'),
    searchInput: document.getElementById('search-input'),
    searchBtn: document.getElementById('search-btn'),
    cartBtn: document.getElementById('cart-btn'),
    cartCount: document.getElementById('cart-count'),
    cartSidebar: document.getElementById('cart-sidebar'),
    closeCart: document.getElementById('close-cart'),
    cartItems: document.getElementById('cart-items'),
    cartTotal: document.getElementById('cart-total'),
    checkoutBtn: document.getElementById('checkout-btn'),
    contactForm: document.getElementById('contact-form'),
    submitBtn: document.getElementById('submit-btn'),
    loadMoreBtn: document.getElementById('load-more-btn'),
    apiStatusIcon: document.getElementById('api-status-icon'),
    apiStatusText: document.getElementById('api-status-text'),
    notification: document.getElementById('notification'),
    notificationText: document.getElementById('notification-text'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mainNav: document.querySelector('.main-nav')
};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

// Función de inicialización
function initApp() {
    // Cargar productos
    loadProducts();
    
    // Configurar event listeners
    setupEventListeners();
    
    // Verificar estado de la API
    checkAPIStatus();
    
    // Cargar carrito desde localStorage
    loadCartFromStorage();
    
    // Actualizar interfaz de carrito
    updateCartUI();
    
    // Ocultar spinner después de cargar
    setTimeout(() => {
        document.querySelector('.loading-spinner').style.display = 'none';
    }, 500);
}

// Cargar productos
function loadProducts() {
    // Simular carga de API
    setTimeout(() => {
        appState.products = PRODUCTS_DATA;
        appState.filteredProducts = [...PRODUCTS_DATA];
        
        // Renderizar productos
        renderProducts(appState.filteredProducts);
    }, 800);
}

// Renderizar productos CON IMÁGENES
function renderProducts(products) {
    if (products.length === 0) {
        DOM.productsContainer.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search"></i>
                <h3>No se encontraron productos</h3>
                <p>Intenta con otros filtros o términos de búsqueda</p>
            </div>
        `;
        return;
    }
    
    DOM.productsContainer.innerHTML = products.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-img">
                <img src="${product.image}" 
                     alt="${product.name}" 
                     loading="lazy"
                     onerror="this.onerror=null; this.src='https://via.placeholder.com/400x300/cccccc/666666?text=${encodeURIComponent(product.name.split(' ')[0])}';">
                ${product.stock < 5 ? '<span class="low-stock-badge">¡Últimas unidades!</span>' : ''}
            </div>
            <div class="product-info">
                <span class="product-category">
                    <i class="${CATEGORY_ICONS[product.category]}"></i>
                    ${getCategoryName(product.category)}
                </span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-stock">
                    <i class="fas fa-box${product.stock > 10 ? '-open' : ''}"></i>
                    Stock: ${product.stock} unidades
                </div>
                <div class="product-footer">
                    <div class="product-price">
                        <span class="price">$${product.price.toFixed(2)}</span>
                        ${product.stock > 10 ? '<span class="price-note">IVA incluido</span>' : ''}
                    </div>
                    <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> Agregar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Añadir event listeners a los botones de agregar al carrito
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Obtener nombre de categoría
function getCategoryName(categoryKey) {
    const categoryNames = {
        motor: 'Motor',
        frenos: 'Frenos',
        suspension: 'Suspensión',
        electrico: 'Eléctrico',
        carroceria: 'Carrocería'
    };
    
    return categoryNames[categoryKey] || categoryKey;
}

// Configurar event listeners
function setupEventListeners() {
    // Filtros de categoría
    DOM.filters.forEach(filter => {
        filter.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            
            // Actualizar botones activos
            DOM.filters.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrar productos
            filterProducts(filterValue);
            
            // Actualizar URL
            history.pushState(null, '', `#${filterValue}`);
        });
    });
    
    // Búsqueda
    DOM.searchBtn.addEventListener('click', performSearch);
    DOM.searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Botón de contacto en header
    document.getElementById('contact-btn').addEventListener('click', function() {
        document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Carrito
    DOM.cartBtn.addEventListener('click', toggleCart);
    DOM.closeCart.addEventListener('click', toggleCart);
    
    // Checkout
    DOM.checkoutBtn.addEventListener('click', function() {
        if (appState.cart.length === 0) {
            showNotification('Tu carrito está vacío', 'warning');
            return;
        }
        
        const total = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        showNotification(`Redirigiendo a pasarela de pago - Total: $${total.toFixed(2)}`, 'info');
        
        // Simular proceso de pago
        setTimeout(() => {
            appState.cart = [];
            updateCartUI();
            saveCartToStorage();
            toggleCart();
            showNotification('¡Compra realizada con éxito! Te contactaremos para coordinar el envío.', 'success');
        }, 2000);
    });
    
    // Formulario de contacto
    DOM.contactForm.addEventListener('submit', submitContactForm);
    
    // Cargar más productos
    DOM.loadMoreBtn.addEventListener('click', function() {
        showNotification('Cargando más productos...', 'info');
        
        // Simular carga de más productos
        setTimeout(() => {
            const newProducts = [
                {
                    id: 9,
                    name: "Radiador de Aluminio",
                    category: "motor",
                    description: "Radiador de aluminio de alta eficiencia para mejor enfriamiento.",
                    price: 145.99,
                    stock: 7,
                    image: "https://images.unsplash.com/photo-1593941707882-a5bba5338fe2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                },
                {
                    id: 10,
                    name: "Kit de Embrague",
                    category: "motor",
                    description: "Kit completo de embrague con disco, presión y collarín.",
                    price: 320.50,
                    stock: 4,
                    image: "https://images.unsplash.com/photo-1620562208106-85d03c8c5d69?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                }
            ];
            
            appState.products.push(...newProducts);
            appState.filteredProducts.push(...newProducts);
            renderProducts(appState.filteredProducts);
            showNotification('2 productos nuevos cargados', 'success');
        }, 1500);
    });
    
    // Menú móvil
    DOM.mobileMenuBtn.addEventListener('click', function() {
        DOM.mainNav.classList.toggle('active');
        this.innerHTML = DOM.mainNav.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : 
            '<i class="fas fa-bars"></i>';
    });
    
    // Cerrar menú móvil al hacer clic en un enlace
    document.querySelectorAll('.main-nav a').forEach(link => {
        link.addEventListener('click', function() {
            DOM.mainNav.classList.remove('active');
            DOM.mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Enlaces de filtro en el footer
    document.querySelectorAll('[data-filter]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const filterValue = this.getAttribute('data-filter');
            
            // Actualizar botones activos
            DOM.filters.forEach(btn => btn.classList.remove('active'));
            document.querySelector(`.filter-btn[data-filter="${filterValue}"]`).classList.add('active');
            
            // Filtrar productos
            filterProducts(filterValue);
            
            // Desplazar a la sección de productos
            document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Enlace de documentación API
    document.getElementById('api-doc-link').addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('📚 Documentación API disponible próximamente', 'info');
    });
    
    // Cerrar carrito al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!DOM.cartSidebar.contains(e.target) && 
            !DOM.cartBtn.contains(e.target) && 
            DOM.cartSidebar.classList.contains('active')) {
            DOM.cartSidebar.classList.remove('active');
        }
    });
}

// Filtrar productos
function filterProducts(category) {
    appState.currentFilter = category;
    
    if (category === 'all') {
        appState.filteredProducts = [...appState.products];
    } else {
        appState.filteredProducts = appState.products.filter(product => product.category === category);
    }
    
    renderProducts(appState.filteredProducts);
}

// Realizar búsqueda
function performSearch() {
    const searchTerm = DOM.searchInput.value.trim().toLowerCase();
    
    if (searchTerm === '') {
        filterProducts(appState.currentFilter);
        return;
    }
    
    const filtered = appState.products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filtered);
    
    // Mostrar mensaje si no hay resultados
    if (filtered.length === 0) {
        DOM.productsContainer.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search"></i>
                <h3>No se encontraron productos para "${searchTerm}"</h3>
                <p>Intenta con otros términos de búsqueda</p>
                <button class="btn btn-outline" onclick="filterProducts('all')">
                    Ver todos los productos
                </button>
            </div>
        `;
    }
}

// Funciones del carrito
function addToCart(productId) {
    const product = appState.products.find(p => p.id === productId);
    
    if (!product) return;
    
    // Verificar stock disponible
    if (product.stock <= 0) {
        showNotification(`Producto ${product.name} agotado`, 'warning');
        return;
    }
    
    // Verificar si el producto ya está en el carrito
    const existingItem = appState.cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity += 1;
        } else {
            showNotification(`No hay suficiente stock de ${product.name}. Stock disponible: ${product.stock}`, 'warning');
            return;
        }
    } else {
        appState.cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Actualizar UI y almacenamiento
    updateCartUI();
    saveCartToStorage();
    
    // Mostrar notificación con animación
    showNotification(`✅ ${product.name} agregado al carrito`, 'success');
    
    // Animación del carrito
    DOM.cartBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        DOM.cartBtn.style.transform = 'scale(1)';
    }, 300);
}

function removeFromCart(productId) {
    const product = appState.cart.find(item => item.id === productId);
    if (product) {
        showNotification(`🗑️ ${product.name} eliminado del carrito`, 'info');
    }
    
    appState.cart = appState.cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCartToStorage();
}

function updateCartUI() {
    // Actualizar contador
    const totalItems = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
    DOM.cartCount.textContent = totalItems;
    DOM.cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    
    // Actualizar lista de productos en el carrito
    if (appState.cart.length === 0) {
        DOM.cartItems.innerHTML = '<p class="empty-cart-msg">Tu carrito está vacío</p>';
        DOM.cartTotal.textContent = '$0.00';
        DOM.checkoutBtn.disabled = true;
        return;
    }
    
    DOM.cartItems.innerHTML = appState.cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/50x50/cccccc/666666?text=${encodeURIComponent(item.name.split(' ')[0])}';">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.quantity} x $${item.price.toFixed(2)}</p>
                <div class="cart-item-controls">
                    <button class="qty-btn minus" data-id="${item.id}">-</button>
                    <span class="qty">${item.quantity}</span>
                    <button class="qty-btn plus" data-id="${item.id}">+</button>
                </div>
            </div>
            <div class="cart-item-actions">
                <div class="cart-item-price">$${(item.quantity * item.price).toFixed(2)}</div>
                <button class="cart-item-remove" data-id="${item.id}" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    // Actualizar total
    const total = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    DOM.cartTotal.textContent = `$${total.toFixed(2)}`;
    DOM.checkoutBtn.disabled = false;
    
    // Añadir event listeners
    document.querySelectorAll('.cart-item-remove').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
    
    // Controladores de cantidad
    document.querySelectorAll('.qty-btn.minus').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            updateCartQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.qty-btn.plus').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            updateCartQuantity(productId, 1);
        });
    });
}

function updateCartQuantity(productId, change) {
    const item = appState.cart.find(item => item.id === productId);
    const product = appState.products.find(p => p.id === productId);
    
    if (!item || !product) return;
    
    const newQuantity = item.quantity + change;
    
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.stock) {
        showNotification(`Stock máximo: ${product.stock} unidades`, 'warning');
        return;
    }
    
    item.quantity = newQuantity;
    updateCartUI();
    saveCartToStorage();
}

function toggleCart() {
    DOM.cartSidebar.classList.toggle('active');
    document.body.style.overflow = DOM.cartSidebar.classList.contains('active') ? 'hidden' : '';
}

// Almacenamiento del carrito
function saveCartToStorage() {
    localStorage.setItem('autoparts_cart', JSON.stringify(appState.cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('autoparts_cart');
    if (savedCart) {
        try {
            appState.cart = JSON.parse(savedCart);
        } catch (e) {
            console.error('Error al cargar el carrito:', e);
            appState.cart = [];
        }
    }
}

// Formulario de contacto
async function submitContactForm(e) {
    e.preventDefault();
    
    // Obtener datos del formulario
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        vehicle: document.getElementById('vehicle').value,
        part: document.getElementById('part').value,
        message: document.getElementById('message').value,
        date: new Date().toLocaleDateString('es-ES'),
        time: new Date().toLocaleTimeString('es-ES'),
        cartItems: appState.cart.map(item => `${item.name} (x${item.quantity})`).join(', ')
    };
    
    // Validación básica
    if (!formData.name || !formData.email || !formData.part) {
        showNotification('Por favor, completa los campos obligatorios', 'warning');
        return;
    }
    
    // Cambiar estado del botón
    DOM.submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    DOM.submitBtn.disabled = true;
    
    try {
        // Enviar a través de EmailJS
        const response = await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.templateId,
            formData
        );
        
        if (response.status === 200) {
            showNotification('✅ Consulta enviada exitosamente. Te contactaremos pronto.', 'success');
            DOM.contactForm.reset();
            
            // Agregar consulta al historial
            const consultas = JSON.parse(localStorage.getItem('consultas') || '[]');
            consultas.push({
                ...formData,
                id: Date.now()
            });
            localStorage.setItem('consultas', JSON.stringify(consultas.slice(-10)));
        } else {
            throw new Error('Error en la respuesta del servidor');
        }
    } catch (error) {
        console.error('Error al enviar el formulario:', error);
        
        // Simular envío si falla EmailJS (para demo)
        if (error.toString().includes('Failed to fetch')) {
            showNotification('⚠️ Modo demo: Consulta simulada (EmailJS requiere configuración real)', 'warning');
            DOM.contactForm.reset();
        } else {
            showNotification('❌ Error al enviar la consulta. Por favor, inténtalo de nuevo.', 'error');
        }
    } finally {
        // Restaurar estado del botón
        DOM.submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Consulta';
        DOM.submitBtn.disabled = false;
    }
}

// Verificar estado de la API
function checkAPIStatus() {
    // Simular verificación de API
    setTimeout(() => {
        appState.apiStatus = 'connected';
        DOM.apiStatusIcon.style.color = '#27ae60';
        DOM.apiStatusIcon.classList.add('fa-spin');
        DOM.apiStatusText.textContent = '✅ API Conectada - Listo para enviar consultas';
        
        // Detener animación después de 1 segundo
        setTimeout(() => {
            DOM.apiStatusIcon.classList.remove('fa-spin');
        }, 1000);
    }, 2000);
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    const colors = {
        success: '#27ae60',
        error: '#e74c3c',
        warning: '#f39c12',
        info: '#3498db'
    };
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    DOM.notification.style.backgroundColor = colors[type] || colors.info;
    DOM.notificationText.textContent = message;
    DOM.notification.querySelector('i').className = `fas ${icons[type] || icons.info}`;
    
    DOM.notification.classList.add('active');
    
    // Ocultar después de 4 segundos
    setTimeout(() => {
        DOM.notification.classList.remove('active');
    }, 4000);
}

// Funciones auxiliares globales
window.clearCart = function() {
    appState.cart = [];
    updateCartUI();
    saveCartToStorage();
    showNotification('Carrito vaciado', 'info');
};

window.viewCart = function() {
    toggleCart();
};

// Scroll suave para todos los enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto parallax en hero
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;
    hero.style.transform = `translateY(${rate}px)`;
});