
const products = [
    {
        id: 'TC001',
        category: 'tortas-cuadradas',
        name: 'Torta Cuadrada de Chocolate',
        price: 45000,
        description: 'Deliciosa torta de chocolate con capas de ganache y un toque de avellanas. Personalizable con mensajes especiales.',
        imageSrc: 'img/tortachocolate.png',
        ingredients: 'Chocolate, harina, huevos, mantequilla, avellanas'
    },
    {
        id: 'TC002',
        category: 'tortas-cuadradas',
        name: 'Torta Cuadrada de Frutas',
        price: 50000,
        description: 'Una mezcla de frutas frescas y crema chantilly sobre un suave bizcocho de vainilla, ideal para celebraciones.',
        imageSrc: 'img/tortafrutas.png', 
        ingredients: 'Frutas frescas, crema chantilly, bizcocho de vainilla'
    },
    {
        id: 'TT001',
        category: 'tortas-circulares',
        name: 'Torta Circular de Vainilla',
        price: 40000,
        description: 'Bizcocho de vainilla clásico relleno con crema pastelera y cubierto con un glaseado dulce, perfecto para cualquier ocasión.',
        imageSrc: 'img/tortavainilla.png', 
        ingredients: 'Vainilla, crema pastelera, glaseado, harina'
    },
    {
        id: 'TT002',
        category: 'tortas-circulares',
        name: 'Torta Circular de Manjar',
        price: 42000,
        description: 'Torta tradicional chilena con manjar y nueces, un deleite para los amantes de los sabores dulces y clásicos.',
        imageSrc: 'img/tortamanjar.png', 
        ingredients: 'Manjar, nueces, bizcocho tradicional'
    },
    {
        id: 'PI001',
        category: 'postres-individuales',
        name: 'Mousse de Chocolate',
        price: 5000,
        description: 'Postre individual cremoso y suave, hecho con chocolate de alta calidad, ideal para los amantes del chocolate.',
        imageSrc: 'img/moussechocolate.png',
        ingredients: 'Chocolate premium, crema, huevos'
    },
    {
        id: 'PI002',
        category: 'postres-individuales',
        name: 'Tiramisú Clásico',
        price: 5500,
        description: 'Un postre italiano individual con capas de café, mascarpone y cacao, perfecto para finalizar cualquier comida.',
        imageSrc: 'img/tiramisu.png', 
        ingredients: 'Café, mascarpone, bizcochos de soletilla, cacao'
    },
    {
        id: 'PSA001',
        category: 'sin-azucar',
        name: 'Torta Sin Azúcar de Naranja',
        price: 48000,
        description: 'Torta ligera y deliciosa, endulzada naturalmente, ideal para quienes buscan opciones más saludables.',
        imageSrc: 'img/tortanaranja.png', 
        ingredients: 'Naranja natural, stevia, harina integral'
    },
    {
        id: 'PSA002',
        category: 'sin-azucar',
        name: 'Cheesecake Sin Azúcar',
        price: 47000,
        description: 'Suave y cremoso, este cheesecake es una opción perfecta para disfrutar sin culpa.',
        imageSrc: 'img/cheesecake.png', 
        ingredients: 'Queso crema, stevia, galletas integrales'
    },
    {
        id: 'PT001',
        category: 'pasteleria-tradicional',
        name: 'Empanada de Manzana',
        price: 3000,
        description: 'Pastelería tradicional rellena de manzanas especiadas, perfecta para un dulce desayuno o merienda.',
        imageSrc: 'img/empanada.png', 
        ingredients: 'Manzanas, canela, masa tradicional'
    },
    {
        id: 'PT002',
        category: 'pasteleria-tradicional',
        name: 'Tarta de Santiago',
        price: 6000,
        description: 'Tradicional tarta española hecha con almendras, azúcar, y huevos, una delicia para los amantes de los postres clásicos.',
        imageSrc: 'img/tartasantiago.png', 
        ingredients: 'Almendras, huevos, azúcar, ralladura de limón'
    },
    {
        id: 'PG001',
        category: 'sin-gluten',
        name: 'Brownie Sin Gluten',
        price: 4000,
        description: 'Rico y denso, este brownie es perfecto para quienes necesitan evitar el gluten sin sacrificar el sabor.',
        imageSrc: 'img/brownie.png', 
        ingredients: 'Chocolate, harina sin gluten, nueces'
    },
    {
        id: 'PG002',
        category: 'sin-gluten',
        name: 'Pan Sin Gluten',
        price: 3500,
        description: 'Suave y esponjoso, ideal para sándwiches o para acompañar cualquier comida.',
        imageSrc: 'img/pan.png', 
        ingredients: 'Harina sin gluten, levadura, semillas'
    },
    {
        id: 'PV001',
        category: 'vegana',
        name: 'Torta Vegana de Chocolate',
        price: 50000,
        description: 'Torta de chocolate húmeda y deliciosa, hecha sin productos de origen animal, perfecta para veganos.',
        imageSrc: 'img/veganachocolate.png', 
        ingredients: 'Chocolate vegano, leche de almendras, harina'
    },
    {
        id: 'PV002',
        category: 'vegana',
        name: 'Galletas Veganas de Avena',
        price: 4500,
        description: 'Crujientes y sabrosas, estas galletas son una excelente opción para un snack saludable y vegano.',
        imageSrc: 'img/galletasavena.png', 
        ingredients: 'Avena, aceite de coco, jarabe de agave'
    },
    {
        id: 'TE001',
        category: 'tortas-especiales',
        name: 'Torta Especial de Cumpleaños',
        price: 55000,
        description: 'Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.',
        imageSrc: 'img/tortacumpleaños.png',
        ingredients: 'Bizcocho premium, crema personalizada, decoraciones'
    },
    {
        id: 'TE002',
        category: 'tortas-especiales',
        name: 'Torta Especial de Boda',
        price: 60000,
        description: 'Elegante y deliciosa, esta torta está diseñada para ser el centro de atención en cualquier boda.',
        imageSrc: 'img/TortaBoda.png', 
        ingredients: 'Bizcocho gourmet, fondant, decoraciones elegantes'
    }
];

// Variables globales
let currentUser = null; 
let cart = []; 
let users = JSON.parse(localStorage.getItem('milsabores_users') || '[]'); 
let filteredProducts = [...products]; 

// Cuando el DOM (Document Object Model) está completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    initializeApp(); 
    setupEventListeners();
    renderProducts(); 
    updateCartCount(); 
    checkURLParameters(); 
});

// Inicializa la aplicación cargando datos guardados
function initializeApp() {
    // Carga la sesión del usuario guardada
    const savedUser = localStorage.getItem('milsabores_current_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
      
        if (currentUser.birthdate) {
            currentUser.birthdate = new Date(currentUser.birthdate);
        }
        updateUserInterface(); 
    }
    
   
    const savedCart = localStorage.getItem('milsabores_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount(); 
        updateCartDisplay(); 
    }
}

// Configura los escuchadores de eventos para interacciones del usuario
function setupEventListeners() {
    
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
   
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
    
   
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
   
    document.addEventListener('click', function(e) {
        const cartSidebar = document.getElementById('cartSidebar');
        const cartButton = e.target.closest('[onclick="toggleCart()"]'); 
        
        
        if (!cartSidebar.contains(e.target) && !cartButton && cartSidebar.classList.contains('open')) {
            toggleCart();
        }
    });
}

// Maneja la búsqueda de productos
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim(); 
    
    
    filteredProducts = query === '' 
        ? [...products] 
        : products.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.ingredients.toLowerCase().includes(query)
        );
    
    renderProducts(); 
    highlightSearchTerm(query); 
}


function highlightSearchTerm(term) {
    if (!term) return; 
    
    
    document.querySelectorAll('.card-text, .product-title').forEach(element => {
        const text = element.textContent;
        
        const highlightedText = text.replace(
            new RegExp(term, 'gi'), 
            match => `<span class="search-highlight">${match}</span>`
        );
       
        if (highlightedText !== text) {
            element.innerHTML = highlightedText;
        }
    });
}

// Maneja el filtrado de productos por categoría
function handleFilter(e) {
    const category = e.target.getAttribute('data-category'); 
    
   
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    
    filteredProducts = category === 'all' 
        ? [...products] 
        : products.filter(product => product.category === category);
    
    renderProducts(); 
}

// Renderiza los productos en la cuadrícula
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = ''; 
    
    
    if (filteredProducts.length === 0) {
        grid.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <div class="empty-state-icon">🔍</div>
                    <h4>No se encontraron productos</h4>
                    <p>Intenta con otros términos de búsqueda o filtros</p>
                </div>
            </div>
        `;
        return;
    }
    
    // Para cada producto filtrado, crea y añade su tarjeta a la cuadrícula
    filteredProducts.forEach(product => {
        grid.appendChild(createProductCard(product));
    });
    
    // Añade una animación de aparición a las tarjetas de producto
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach(card => {
            card.classList.add('fade-in');
        });
    }, 100);
}

// Crea el elemento HTML para una tarjeta de producto
function createProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4 mb-4'; 
    
    const discountPrice = calculateDiscountPrice(product.price); 
    const hasDiscount = currentUser && discountPrice < product.price; 
    
    col.innerHTML = `
        <div class="card product-card h-100">
            <div class="product-image">
                <img src="${product.imageSrc}" alt="${product.name}" class="img-fluid">
            </div>
            <div class="card-body d-flex flex-column">
                <h5 class="card-title product-title">${product.name}</h5>
                <span class="category-badge">${getCategoryName(product.category)}</span>
                <p class="card-text product-description flex-grow-1">${product.description}</p>
                <div class="product-price mb-3">
                    ${hasDiscount 
                        ? `<span class="text-decoration-line-through text-muted">$${product.price.toLocaleString()}</span>
                           <span class="text-success fw-bold">$${discountPrice.toLocaleString()}</span>
                           <span class="discount-badge">-${Math.round((1 - discountPrice / product.price) * 100)}%</span>` 
                        : `$${product.price.toLocaleString()}`
                    } CLP
                </div>
                <div class="d-flex gap-2 flex-wrap">
                    <button class="btn btn-outline-primary btn-sm flex-fill" onclick="viewProduct('${product.id}')">
                        <i class="fas fa-eye"></i> Ver Detalles
                    </button>
                    <button class="btn btn-primary btn-sm flex-fill" onclick="addToCart('${product.id}')">
                        <i class="fas fa-cart-plus"></i> Al Carrito
                    </button>
                    <button class="btn btn-info btn-sm share-btn" onclick="shareProduct('${product.id}')" title="Compartir">
                        <i class="fas fa-share-alt"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

// Obtiene el nombre legible de una categoría
function getCategoryName(category) {
    const categoryNames = {
        'tortas-cuadradas': 'Tortas Cuadradas',
        'tortas-circulares': 'Tortas Circulares',
        'postres-individuales': 'Postres Individuales',
        'sin-azucar': 'Sin Azúcar',
        'sin-gluten': 'Sin Gluten',
        'vegana': 'Vegana',
        'pasteleria-tradicional': 'Tradicional',
        'tortas-especiales': 'Especiales'
    };
    return categoryNames[category] || category; 
}

// Calcula el precio con descuento si el usuario tiene uno
function calculateDiscountPrice(originalPrice) {
    
    if (!currentUser || !currentUser.discount) return originalPrice;
 
    return Math.round(originalPrice * (1 - currentUser.discount));
}

// Maneja el registro de nuevos usuarios
function handleRegister(e) {
    e.preventDefault(); 
    
    const formData = {
        name: document.getElementById('registerName').value,
        email: document.getElementById('registerEmail').value,
        birthdate: new Date(document.getElementById('registerBirthdate').value),
        password: document.getElementById('registerPassword').value,
        code: document.getElementById('registerCode').value.trim()
    };
    
    // Valida si el email ya está registrado
    if (users.find(user => user.email === formData.email)) {
        showNotification('Este email ya está registrado', 'error');
        return;
    }
    
    const age = calculateAge(formData.birthdate); // Calcula la edad del usuario
    let discount = 0;
    let discountType = '';
    
    // Aplica descuento por edad (50% para mayores de 50)
    if (age >= 50) {
        discount = 0.5;
        discountType = 'Adulto Mayor (50% descuento)';
    } 
    // Aplica descuento por código promocional
    else if (formData.code.toLowerCase() === 'felices50') {
        discount = 0.1;
        discountType = 'FELICES50 (10% descuento de por vida)';
    }
    
    // Crea el objeto de usuario
    const user = {
        id: Date.now(), 
        name: formData.name,
        email: formData.email,
        birthdate: formData.birthdate.toISOString(),
        password: formData.password, 
        discount: discount,
        discountType: discountType,
        isStudent: formData.email.includes('@duoc.cl'),
        registrationDate: new Date().toISOString() 
    };
    
    // Guarda el nuevo usuario
    users.push(user);
    localStorage.setItem('milsabores_users', JSON.stringify(users));
    
    // Inicia sesión automáticamente con el nuevo usuario
    currentUser = user;
    localStorage.setItem('milsabores_current_user', JSON.stringify(currentUser));
    
    // Cierra el modal de registro y muestra una notificación de éxito
    bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
    showNotification(`¡Bienvenido ${user.name}! ${discountType}`, 'success');
    updateUserInterface();
    renderProducts(); 
}

// Maneja el inicio de sesión de usuarios existentes
function handleLogin(e) {
    e.preventDefault(); 
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Busca al usuario por email y contraseña
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        // Convierte la fecha de nacimiento de string a objeto Date si existe
        if (currentUser.birthdate) {
            currentUser.birthdate = new Date(currentUser.birthdate);
        }
        localStorage.setItem('milsabores_current_user', JSON.stringify(currentUser));
        
        // Cierra el modal de login y muestra una notificación de bienvenida
        bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
        showNotification(`¡Bienvenido de vuelta, ${user.name}!`, 'success');
        updateUserInterface(); 
        renderProducts(); 
    } else {
        showNotification('Email o contraseña incorrectos', 'error'); 
    }
}

// Calcula la edad de una persona a partir de su fecha de nacimiento
function calculateAge(birthdate) {
    const today = new Date();
    const birth = new Date(birthdate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    // Ajusta la edad si el cumpleaños aún no ha pasado este año
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

// Actualiza la interfaz de usuario para mostrar información del usuario logueado
function updateUserInterface() {
    if (!currentUser) return; 
    
    const userActions = document.getElementById('userActions');
    const isBirthday = checkIfBirthday(currentUser.birthdate); 
    
    // Actualiza el HTML de la sección de acciones del usuario
    userActions.innerHTML = `
        <div class="user-info text-white me-2">
            <div><i class="fas fa-user"></i> ${currentUser.name}</div>
            ${currentUser.discountType ? `<small>${currentUser.discountType}</small>` : ''}
            ${isBirthday && currentUser.isStudent ? '<small class="d-block">🎂 ¡Feliz Cumpleaños!</small>' : ''}
        </div>
        <div class="dropdown">
            <button class="btn btn-outline-light btn-sm dropdown-toggle" type="button" data-bs-toggle="dropdown">
                <i class="fas fa-user-cog"></i>
            </button>
            <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#" onclick="showProfile()"><i class="fas fa-user"></i> Perfil</a></li>
                <li><a class="dropdown-item" href="#" onclick="showOrders()"><i class="fas fa-receipt"></i> Mis Pedidos</a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item" href="#" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Cerrar Sesión</a></li>
            </ul>
        </div>
        <button class="btn btn-warning btn-sm position-relative" onclick="toggleCart()">
            <i class="fas fa-shopping-cart"></i> Carrito
            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" id="cartCount">${cart.length}</span>
        </button>
    `;
}

// Verifica si hoy es el cumpleaños del usuario
function checkIfBirthday(birthdate) {
    if (!birthdate) return false; 
    const today = new Date();
    const birth = new Date(birthdate);
    return today.getMonth() === birth.getMonth() && today.getDate() === birth.getDate();
}

// Cierra la sesión del usuario actual
function logout() {
    currentUser = null; 
    localStorage.removeItem('milsabores_current_user'); 
    
    
    document.getElementById('userActions').innerHTML = `
        <button class="btn btn-outline-light btn-sm" data-bs-toggle="modal" data-bs-target="#loginModal">
            <i class="fas fa-sign-in-alt"></i> Iniciar Sesión
        </button>
        <button class="btn btn-light btn-sm" data-bs-toggle="modal" data-bs-target="#registerModal">
            <i class="fas fa-user-plus"></i> Registrarse
        </button>
        <button class="btn btn-warning btn-sm position-relative" onclick="toggleCart()">
            <i class="fas fa-shopping-cart"></i> Carrito
            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" id="cartCount">${cart.length}</span>
        </button>
    `;
    
    showNotification('Sesión cerrada correctamente', 'success'); 
    renderProducts(); 
}

// Muestra los detalles de un producto en un modal
function viewProduct(productId) {
    const product = products.find(p => p.id === productId); 
    if (!product) return; 
    
    const discountPrice = calculateDiscountPrice(product.price);
    const hasDiscount = currentUser && discountPrice < product.price; 
    const minDeliveryDate = new Date().toISOString().split('T')[0]; 

    // Actualiza el contenido del modal de detalles del producto
    document.getElementById('productDetails').innerHTML = `
        <div class="row">
            <div class="col-md-6 text-center">
                <div class="product-image mb-3" style="height: 250px;">
                    <img src="${product.imageSrc}" alt="${product.name}" class="img-fluid">
                </div>
                <div class="d-flex justify-content-center gap-2">
                    <button class="btn btn-primary" onclick="addToCartWithDetails('${product.id}')">
                        <i class="fas fa-cart-plus"></i> Agregar al Carrito
                    </button>
                    <button class="btn btn-info" onclick="shareProduct('${product.id}')">
                        <i class="fas fa-share-alt"></i> Compartir
                    </button>
                </div>
            </div>
            <div class="col-md-6">
                <h3>${product.name}</h3>
                <span class="category-badge mb-3">${getCategoryName(product.category)}</span>
                <p class="mb-3">${product.description}</p>
                <p class="mb-3"><strong>Ingredientes:</strong> ${product.ingredients}</p>
                <div class="product-price mb-4">
                    ${hasDiscount 
                        ? `<span class="text-decoration-line-through text-muted">$${product.price.toLocaleString()}</span>
                           <span class="text-success fw-bold fs-4">$${discountPrice.toLocaleString()}</span>
                           <span class="discount-badge">-${Math.round((1 - discountPrice / product.price) * 100)}%</span>` 
                        : `<span class="fs-4 fw-bold">$${product.price.toLocaleString()}</span>`
                    } CLP
                </div>
                
                <div class="customization-section">
                    <h6><i class="fas fa-edit"></i> Personalización</h6>
                    <div class="mb-3">
                        <label for="customMessage" class="form-label">Mensaje personalizado:</label>
                        <textarea id="customMessage" class="form-control" rows="3" placeholder="Ej: Feliz Cumpleaños María"></textarea>
                    </div>
                    <div class="mb-3">
                        <label for="deliveryDate" class="form-label">Fecha de entrega preferida:</label>
                        <input type="date" id="deliveryDate" class="form-control" min="${minDeliveryDate}">
                    </div>
                    <div class="mb-3">
                        <label for="productQuantity" class="form-label">Cantidad:</label>
                        <div class="quantity-controls">
                            <button type="button" class="quantity-btn" onclick="updateQuantity(-1)">-</button>
                            <span id="productQuantity" class="quantity-display">1</span>
                            <button type="button" class="quantity-btn" onclick="updateQuantity(1)">+</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Muestra el modal de detalles del producto
    new bootstrap.Modal(document.getElementById('productModal')).show();
}

// Actualiza la cantidad de un producto en el modal de detalles
function updateQuantity(change) {
    const quantityElement = document.getElementById('productQuantity');
    let currentQuantity = parseInt(quantityElement.textContent);
    currentQuantity = Math.max(1, currentQuantity + change); 
    quantityElement.textContent = currentQuantity;
}

// Añade un producto al carrito (versión simple desde la tarjeta)
function addToCart(productId) {
   
    if (!currentUser) {
        showNotification('Por favor inicia sesión para agregar productos al carrito', 'error');
        new bootstrap.Modal(document.getElementById('loginModal')).show();
        return;
    }
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
   
    const existingItem = cart.find(item => item.id === productId && !item.customMessage);
    
    if (existingItem) {
        existingItem.quantity += 1; 
    } else {
        
        cart.push({
            ...product,
            quantity: 1,
            customMessage: '',
            deliveryDate: '',
            addedAt: new Date().toISOString()
        });
    }
    
    saveCart(); 
    updateCartCount(); 
    updateCartDisplay(); 
    showNotification(`${product.name} agregado al carrito`, 'success'); 
}

// Añade un producto al carrito con detalles de personalización (desde el modal de detalles)
function addToCartWithDetails(productId) {
    
    if (!currentUser) {
        showNotification('Por favor inicia sesión para agregar productos al carrito', 'error');
        new bootstrap.Modal(document.getElementById('loginModal')).show();
        return;
    }
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
   
    const customMessage = document.getElementById('customMessage')?.value || '';
    const deliveryDate = document.getElementById('deliveryDate')?.value || '';
    const quantity = parseInt(document.getElementById('productQuantity')?.textContent || '1');
    
   
    cart.push({
        ...product,
        quantity: quantity,
        customMessage: customMessage.trim(),
        deliveryDate: deliveryDate,
        addedAt: new Date().toISOString() 
    });
    
    saveCart(); 
    updateCartCount(); 
    updateCartDisplay(); 
    
    // Cierra el modal de detalles y muestra una notificación
    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    showNotification(`${product.name} agregado al carrito${customMessage ? ' con personalización' : ''}`, 'success');
}

// Guarda el estado actual del carrito en el almacenamiento local
function saveCart() {
    localStorage.setItem('milsabores_cart', JSON.stringify(cart));
}

// Actualiza el número de ítems en el icono del carrito
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0); 
    document.querySelectorAll('#cartCount').forEach(el => {
        if (el) el.textContent = count; 
    });
}

// Abre o cierra la barra lateral del carrito
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    cartSidebar.classList.toggle('open'); 
    cartOverlay.classList.toggle('show'); 
    
    if (cartSidebar.classList.contains('open')) {
        updateCartDisplay(); 
    }
}

// Actualiza el contenido y el total de la barra lateral del carrito
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    
  
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🛒</div>
                <p>Tu carrito está vacío</p>
                <button class="btn btn-primary btn-sm" onclick="toggleCart()">Continuar Comprando</button>
            </div>
        `;
        cartTotalElement.textContent = 'Total: $0 CLP';
        return;
    }
    
    let total = 0;
    let itemsHtml = '';
    
    // Verifica si es el cumpleaños de un estudiante DuocUC para ofrecer una torta gratis
    const isBirthday = currentUser && currentUser.isStudent && checkIfBirthday(currentUser.birthdate);
    if (isBirthday) {
        itemsHtml += `
            <div class="birthday-special mb-3">
                <h6><i class="fas fa-gift"></i> ¡Regalo de Cumpleaños!</h6>
                <p class="mb-0">🎂 Torta de Cumpleaños GRATIS para estudiantes DuocUC</p>
            </div>
        `;
    }
    
    // Genera el HTML para cada ítem en el carrito
    cart.forEach((item, index) => {
        const itemPrice = calculateDiscountPrice(item.price);
        const itemTotal = itemPrice * item.quantity;
        total += itemTotal;
        
        itemsHtml += `
            <div class="cart-item">
                <div class="d-flex">
                    <div class="cart-item-image me-3">
                        <img src="${item.imageSrc}" alt="${item.name}" class="img-fluid">
                    </div>
                    <div class="cart-item-info flex-grow-1">
                        <h6 class="cart-item-title">${item.name}</h6>
                        <div class="cart-item-price">$${itemTotal.toLocaleString()} CLP</div>
                        <div class="cart-item-meta">
                            Cantidad: ${item.quantity}
                            ${item.customMessage ? `<br>Mensaje: "${item.customMessage}"` : ''}
                            ${item.deliveryDate ? `<br>Entrega: ${formatDate(item.deliveryDate)}` : ''}
                        </div>
                    </div>
                    <div class="d-flex flex-column align-items-end">
                        <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${index})" title="Eliminar">
                            <i class="fas fa-trash"></i>
                        </button>
                        <div class="quantity-controls mt-2">
                            <button class="quantity-btn" onclick="updateCartItemQuantity(${index}, -1)">-</button>
                            <span class="quantity-display">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateCartItemQuantity(${index}, 1)">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = itemsHtml; 
    cartTotalElement.innerHTML = `
        <div class="text-center">
            ${currentUser && currentUser.discount > 0 
                ? `<small class="text-success">Descuento aplicado: ${currentUser.discountType}</small><br>` 
                : ''
            }
            <strong>Total: $${total.toLocaleString()} CLP</strong>
        </div>
    `;
}

// Actualiza la cantidad de un ítem específico en el carrito
function updateCartItemQuantity(index, change) {
    if (cart[index]) {
        cart[index].quantity = Math.max(1, cart[index].quantity + change); 
        saveCart(); 
        updateCartCount(); 
        updateCartDisplay(); 
    }
}

// Elimina un ítem del carrito
function removeFromCart(index) {
    const item = cart[index];
    cart.splice(index, 1); 
    saveCart(); 
    updateCartCount(); 
    updateCartDisplay(); 
    showNotification(`${item.name} eliminado del carrito`, 'success'); 
}

// Formatea una fecha a un formato legible local
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-CL');
}

// Proceso de finalización de compra (checkout)
function checkout() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'error');
        return;
    }
    
    // Requiere que el usuario esté logueado
    if (!currentUser) {
        showNotification('Por favor inicia sesión para continuar', 'error');
        new bootstrap.Modal(document.getElementById('loginModal')).show();
        return;
    }
    
    const orderId = 'PMS' + Date.now(); 
    const orderTotal = cart.reduce((total, item) => total + calculateDiscountPrice(item.price) * item.quantity, 0); // Calcula el total de la orden
    
    // Crea el objeto de la orden
    const order = {
        id: orderId,
        userId: currentUser.id,
        items: cart.map(item => ({ 
            ...item,
            addedAt: item.addedAt ? new Date(item.addedAt).toISOString() : undefined 
        })),
        total: orderTotal,
        status: 'confirmed',
        orderDate: new Date().toISOString(), 
        estimatedDelivery: getEstimatedDelivery().toISOString() 
    };
    
    // Guarda la orden en el almacenamiento local
    const orders = JSON.parse(localStorage.getItem('milsabores_orders') || '[]');
    orders.push(order);
    localStorage.setItem('milsabores_orders', JSON.stringify(orders));
    
    // Limpia el carrito después de la compra
    cart = [];
    saveCart();
    updateCartCount();
    updateCartDisplay();
    toggleCart(); // Cierra la barra lateral del carrito
    
    showNotification(`¡Pedido confirmado! Número de orden: ${orderId}`, 'success'); 
    
    simulateOrderProgress(orderId); 
    showOrderConfirmation(order); 
}

// Calcula la fecha estimada de entrega (2 días a partir de ahora)
function getEstimatedDelivery() {
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 2); 
    return deliveryDate;
}

// Simula el progreso de una orden con notificaciones
function simulateOrderProgress(orderId) {
    setTimeout(() => {
        showNotification(`Pedido ${orderId}: En preparación 👨‍🍳`, 'success');
    }, 3000);
    
    setTimeout(() => {
        showNotification(`Pedido ${orderId}: Listo para envío 📦`, 'success');
    }, 8000); 
    
    setTimeout(() => {
        showNotification(`Pedido ${orderId}: En camino 🚚`, 'success');
    }, 15000); 
}

// Muestra un modal de confirmación de la orden
function showOrderConfirmation(order) {
    const modalHtml = `
        <div class="modal fade" id="orderConfirmationModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header bg-success text-white">
                        <h5 class="modal-title"><i class="fas fa-check-circle"></i> ¡Pedido Confirmado!</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="text-center mb-4">
                            <h3>Orden #${order.id}</h3>
                            <p class="text-muted">Fecha: ${formatDate(order.orderDate)}</p>
                        </div>
                        <div class="row">
                            <div class="col-md-6">
                                <h6>Productos:</h6>
                                ${order.items.map(item => `
                                    <div class="d-flex justify-content-between mb-2">
                                        <span>${item.name} x${item.quantity}</span>
                                        <span>$${(calculateDiscountPrice(item.price) * item.quantity).toLocaleString()}</span>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="col-md-6">
                                <h6>Información de entrega:</h6>
                                <p><strong>Total:</strong> $${order.total.toLocaleString()} CLP</p>
                                <p><strong>Entrega estimada:</strong> ${formatDate(order.estimatedDelivery)}</p>
                                <p><strong>Estado:</strong> <span class="badge bg-success">Confirmado</span></p>
                            </div>
                        </div>
                        <div class="mt-4 p-3 bg-light rounded">
                            <p class="mb-0"><i class="fas fa-info-circle"></i> Te enviaremos actualizaciones del estado de tu pedido por email.</p>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        <button type="button" class="btn btn-primary" onclick="trackOrder('${order.id}')">Rastrear Pedido</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Elimina cualquier modal de confirmación de orden existente antes de añadir el nuevo
    document.getElementById('orderConfirmationModal')?.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml); 
    new bootstrap.Modal(document.getElementById('orderConfirmationModal')).show(); 
}

// Rastrea el estado de una orden (simulado)
function trackOrder(orderId) {
    const orders = JSON.parse(localStorage.getItem('milsabores_orders') || '[]');
    const order = orders.find(o => o.id === orderId);
    
    if (order) {
        showNotification(`Rastreando pedido ${orderId}...`, 'success');
      
    }
}

// Comparte un producto en redes sociales o copia el enlace
function shareProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const shareText = `¡Mira este delicioso ${product.name} de Pastelería Mil Sabores! 🍰`;
    const shareUrl = `${window.location.origin}${window.location.pathname}?product=${productId}`;
    
   
    if (navigator.share) {
        navigator.share({
            title: product.name,
            text: shareText,
            url: shareUrl
        }).then(() => {
            showNotification('Producto compartido exitosamente', 'success');
        }).catch(err => {
            console.error('Error al compartir:', err);
            showNotification('No se pudo compartir el producto', 'error');
        });
    } else {
       
        navigator.clipboard.writeText(`${shareText} ${shareUrl}`).then(() => {
            showNotification('Enlace copiado al portapapeles', 'success');
        }).catch(() => {
            showNotification('No se pudo copiar el enlace', 'error');
        });
    }
}

// Muestra una notificación (usando toasts de Bootstrap)
function showNotification(message, type = 'success') {
    const toastElement = document.getElementById('notificationToast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message; 
    toastElement.className = `toast toast-${type}`; 
    
    const toast = new bootstrap.Toast(toastElement, {
        autohide: true,
        delay: 5000 
    });
    
    toast.show(); 
}

// Verifica los parámetros de la URL (útil para productos compartidos)
function checkURLParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('product'); 
    
    if (productId) {
        setTimeout(() => {
            viewProduct(productId); 
            
            window.history.replaceState({}, document.title, window.location.pathname);
        }, 1000); 
    }
}


function showProfile() {
    if (!currentUser) return; 
    
    const profileModalHtml = `
        <div class="modal fade" id="profileModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title"><i class="fas fa-user"></i> Mi Perfil</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Nombre:</label>
                            <input type="text" class="form-control" value="${currentUser.name}" readonly>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Email:</label>
                            <input type="email" class="form-control" value="${currentUser.email}" readonly>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Fecha de Nacimiento:</label>
                            <input type="date" class="form-control" value="${currentUser.birthdate ? new Date(currentUser.birthdate).toISOString().split('T')[0] : ''}" readonly>
                        </div>
                        ${currentUser.discountType ? `
                            <div class="discount-info">
                                <i class="fas fa-percent"></i> ${currentUser.discountType}
                            </div>
                        ` : ''}
                        ${currentUser.isStudent ? `
                            <div class="alert alert-info">
                                <i class="fas fa-graduation-cap"></i> Estudiante DuocUC - Torta gratis en tu cumpleaños
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Elimina cualquier modal de perfil existente antes de añadir el nuevo
    document.getElementById('profileModal')?.remove();
    document.body.insertAdjacentHTML('beforeend', profileModalHtml); 
    new bootstrap.Modal(document.getElementById('profileModal')).show(); 
}

// Muestra un modal con el historial de pedidos del usuario
function showOrders() {
    if (!currentUser) return; 
    
    const orders = JSON.parse(localStorage.getItem('milsabores_orders') || '[]');
    const userOrders = orders.filter(order => order.userId === currentUser.id); 
    
    const ordersModalHtml = `
        <div class="modal fade" id="ordersModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title"><i class="fas fa-receipt"></i> Mis Pedidos</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        ${userOrders.length === 0 
                            ? '<div class="empty-state"><div class="empty-state-icon">📋</div><p>No tienes pedidos aún</p></div>' 
                            : userOrders.map(order => `
                                <div class="card mb-3">
                                    <div class="card-header d-flex justify-content-between">
                                        <strong>Orden #${order.id}</strong>
                                        <span class="badge bg-success">${order.status}</span>
                                    </div>
                                    <div class="card-body">
                                        <div class="row">
                                            <div class="col-md-6">
                                                <small class="text-muted">Fecha: ${formatDate(order.orderDate)}</small>
                                                <p>Total: $${order.total.toLocaleString()} CLP</p>
                                            </div>
                                            <div class="col-md-6">
                                                <small class="text-muted">Entrega estimada: ${formatDate(order.estimatedDelivery)}</small>
                                            </div>
                                        </div>
                                        <details>
                                            <summary>Ver productos</summary>
                                            ${order.items.map(item => `
                                                <div class="d-flex justify-content-between mt-2">
                                                    <span>${item.name} x${item.quantity}</span>
                                                    <span>$${(calculateDiscountPrice(item.price) * item.quantity).toLocaleString()}</span>
                                                </div>
                                            `).join('')}
                                        </details>
                                    </div>
                                </div>
                            `).join('')
                        }
                    </div>
                </div>
            </div>
        </div>
    `;a
    
  
    document.getElementById('ordersModal')?.remove();
    document.body.insertAdjacentHTML('beforeend', ordersModalHtml);
    new bootstrap.Modal(document.getElementById('ordersModal')).show(); 
}


document.addEventListener('DOMContentLoaded', function() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href')); 
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    });
});