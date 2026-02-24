/* =====================
   State Management
===================== */
const state = {
    products: [
        // ===== BURGERS =====
        
        {
            id: 1,
            name: "Classic Cheeseburger",
            category: "burger",
            price: 199,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop",
            description: "Juicy beef patty with cheddar cheese, lettuce, and tomato."
        },
        {
            id: 2,
            name: "Double Bacon Burger",
            category: "burger",
            price: 279,
            rating: 4.6,
            image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=600&auto=format&fit=crop",
            description: "Two beef patties, crispy bacon, and special sauce."
        },
        {
            id: 3,
            name: "Chicken Zinger Burger",
            category: "burger",
            price: 229,
            rating: 4.4,
            image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_opt_1/1a19c595034859.5e8dbad5ab0c2.jpg",
            // image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=600&auto=format&fit=crop",
            description: "Crispy fried chicken with spicy mayo and coleslaw."
        },
        {
            id: 4,
            name: "Veggie Supreme Burger",
            category: "burger",
            price: 179,
            rating: 4.3,
            image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop",
            description: "Plant-based patty with avocado, lettuce, and pickles."
        },
        {
            id: 36,
            name: "Mushroom Swiss Burger",
            category: "burger",
            price: 249,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?q=80&w=600&auto=format&fit=crop",
            description: "Beef patty topped with sautéed mushrooms and Swiss cheese."
        },

        // ===== PIZZA =====
        {
            id: 5,
            name: "Margherita Pizza",
            category: "pizza",
            price: 299,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800",
            description: "Classic tomato sauce, fresh mozzarella, and aromatic basil."
        },
        {
            id: 6,
            name: "Pepperoni Feast",
            category: "pizza",
            price: 399,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop",
            description: "Loaded with double pepperoni and extra cheese."
        },
        {
            id: 7,
            name: "BBQ Chicken Pizza",
            category: "pizza",
            price: 349,
            rating: 4.6,
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop",
            description: "Smoky BBQ sauce, grilled chicken, red onions and cilantro."
        },
        {
            id: 8,
            name: "Farm Fresh Veggie Pizza",
            category: "pizza",
            price: 319,
            rating: 4.4,
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop",
            description: "Bell peppers, mushrooms, olives, onions on thin crust."
        },
        {
            id: 37,
            name: "Paneer Tikka Pizza",
            category: "pizza",
            price: 359,
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1566843972142-a7fcb70de55a?q=80&w=600&auto=format&fit=crop",
            description: "Fusing Indian flavors with pizza - spiced paneer and veggies."
        },

        // ===== SUSHI =====
        {
            id: 9,
            name: "Tuna Sashimi",
            category: "sushi",
            price: 389,
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=600&auto=format&fit=crop",
            description: "High-grade fresh tuna slices served with wasabi and ginger."
        },
        {
            id: 10,
            name: "Salmon Nigiri",
            category: "sushi",
            price: 299,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?q=80&w=600&auto=format&fit=crop",
            description: "Fresh salmon slice over seasoned sushi rice."
        },
        {
            id: 11,
            name: "Dragon Roll",
            category: "sushi",
            price: 429,
            rating: 4.9,
            image: "https://png.pngtree.com/png-vector/20231121/ourmid/pngtree-dragon-rolls-a-ceramic-plate-png-image_10679574.png",
            // image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?q=80&w=600&auto=format&fit=crop",
            description: "Eel, avocado, and cucumber topped with thinly sliced avocado."
        },
        {
            id: 12,
            name: "California Roll",
            category: "sushi",
            price: 279,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=600&auto=format&fit=crop",
            description: "Crab meat, avocado, and cucumber in inside-out roll."
        },
        {
            id: 38,
            name: "Grilled Salmon Steak",
            category: "indian",
            price: 549,
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=600&auto=format&fit=crop",
            description: "Premium Atlantic salmon fillet grilled to perfection with lemon butter sauce."
        },

        // ===== INDIAN =====
        {
            id: 13,
            name: "Butter Chicken",
            category: "indian",
            price: 299,
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=600&auto=format&fit=crop",
            description: "Creamy tomato gravy with tender chicken, served with naan."
        },
        {
            id: 14,
            name: "Paneer Tikka",
            category: "indian",
            price: 249,
            rating: 4.6,
            image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=600&auto=format&fit=crop",
            description: "Chargrilled cottage cheese with spices and mint chutney."
        },
        {
            id: 15,
            name: "Chicken Biryani",
            category: "indian",
            price: 329,
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop",
            description: "Fragrant basmati rice layered with spiced chicken and saffron."
        },
        {
            id: 16,
            name: "Masala Dosa",
            category: "indian",
            price: 149,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=600&auto=format&fit=crop",
            description: "Crispy rice crepe filled with spiced potato, served with chutney."
        },
        {
            id: 17,
            name: "Misal Pav",
            category: "indian",
            price: 159,
            rating: 4.8,
            // image: "https://images.unsplash.com/photo-1601050638911-c3228383a826?q=80&w=800&auto=format&fit=crop",
            image: "https://images.pexels.com/photos/17223835/pexels-photo-17223835/free-photo-of-puneri-misal-pav.jpeg?auto=compress&cs=tinysrgb&w=1600",
            description: "A spicy sprouts curry topped with onions, tomatoes, and farsan, served with soft buttered bread rolls."
        },
        {
            id: 18,
            name: "Tandoori Chicken",
            category: "indian",
            price: 349,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=600&auto=format&fit=crop",
            description: "Marinated chicken roasted in clay oven with spices and yogurt."
        },

        // ===== CHINESE =====
        {
            id: 19,
            name: "Kung Pao Chicken",
            category: "chinese",
            price: 279,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=600&auto=format&fit=crop",
            description: "Stir-fried chicken with peanuts, chili peppers, and vegetables."
        },
        {
            id: 20,
            name: "Veg Fried Rice",
            category: "chinese",
            price: 179,
            rating: 4.3,
            image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=600&auto=format&fit=crop",
            description: "Wok-tossed rice with fresh vegetables and soy sauce."
        },
        {
            id: 21,
            name: "Hakka Noodles",
            category: "chinese",
            price: 199,
            rating: 4.4,
            image: "https://www.mygingergarlickitchen.com/wp-content/rich-markup-images/4x3/4x3-vegetable-hakka-noodles.jpg",
            // image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=600&auto=format&fit=crop",
            description: "Stir-fried noodles with peppers, cabbage, and spring onions."
        },
        {
            id: 22,
            name: "Manchurian Gobi",
            category: "chinese",
            price: 199,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1618449840665-9ed506d73a34?q=80&w=600&auto=format&fit=crop",
            description: "Crispy cauliflower tossed in tangy manchurian sauce."
        },
        {
            id: 39,
            name: "Veg Dim Sums",
            category: "chinese",
            price: 249,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=600&auto=format&fit=crop",
            description: "Delicate steamed dumplings filled with finely chopped garden vegetables."
        },

        // ===== DRINKS =====
        {
            id: 23,
            name: "Mango Smoothie",
            category: "drinks",
            price: 129,
            rating: 4.6,
            image: "https://images.unsplash.com/photo-1546173159-315724a31696?q=80&w=600&auto=format&fit=crop",
            description: "Fresh mango blended with yogurt and a hint of cardamom."
        },
        {
            id: 24,
            name: "Iced Coffee",
            category: "drinks",
            price: 149,
            rating: 4.5,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwb39dnHXFMWaZpGnWUWIvlUVgdsP40iDTUQ&s",
            // image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600&auto=format&fit=crop",
            description: "Cold brewed coffee with milk, ice, and caramel drizzle."
        },
        {
            id: 25,
            name: "Fresh Lime Soda",
            category: "drinks",
            price: 89,
            rating: 4.3,
            image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop",
            description: "Refreshing lime juice with soda water and a dash of salt."
        },
        {
            id: 26,
            name: "Masala Chai",
            category: "drinks",
            price: 59,
            rating: 4.8,
            image: "https://t4.ftcdn.net/jpg/01/66/87/43/360_F_166874362_kZTGg8x1JgRsSCJgO0GWhrkgSWa4ZqRA.jpg",
            // image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?q=80&w=600&auto=format&fit=crop",
            description: "Indian spiced tea with ginger, cardamom, and fresh milk."
        },
        {
            id: 40,
            name: "Blue Lagoon Mocktail",
            category: "drinks",
            price: 159,
            rating: 4.4,
            image: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?q=80&w=600&auto=format&fit=crop",
            description: "Refreshing blue curaçao with lemon and fizzy club soda."
        },

        // ===== SALADS =====
        {
            id: 27,
            name: "Caesar Salad",
            category: "salad",
            price: 219,
            rating: 4.4,
            image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=600&auto=format&fit=crop",
            description: "Crisp romaine, parmesan, croutons, and creamy caesar dressing."
        },
        {
            id: 28,
            name: "Greek Salad",
            category: "salad",
            price: 199,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=600&auto=format&fit=crop",
            description: "Cucumber, tomato, olives, feta cheese with olive oil dressing."
        },
        {
            id: 29,
            name: "Quinoa Power Bowl",
            category: "salad",
            price: 279,
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop",
            description: "Quinoa with roasted veggies, avocado, and tahini dressing."
        },
        {
            id: 35,
            name: "Healthy Fruit Salad",
            category: "salad",
            price: 189,
            rating: 4.5,
            image: "https://th.bing.com/th/id/OIP.bYV_gdJcUlH1fcd9bP8w3AHaLI?w=184&h=277&c=7&r=0&o=7&pid=1.7&rm=3",
            // image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=600&auto=format&fit=crop",
            description: "Refreshing mix of seasonal fruits with a honey-lime dressing."
        },
        {
            id: 41,
            name: "Roasted Beet Salad",
            category: "salad",
            price: 229,
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=600&auto=format&fit=crop",
            description: "Earthy roasted beets with goat cheese, walnuts, and balsamic."
        },

        // ===== DESSERTS =====
        {
            id: 30,
            name: "Chocolate Lava Cake",
            category: "dessert",
            price: 179,
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=600&auto=format&fit=crop",
            description: "Warm chocolate cake with a gooey molten center."
        },
        {
            id: 31,
            name: "Strawberry Cheesecake",
            category: "dessert",
            price: 199,
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=600&auto=format&fit=crop",
            description: "Creamy cheesecake topped with fresh strawberry compote."
        },
        {
            id: 32,
            name: "Warm Chocolate Brownie",
            category: "dessert",
            price: 159,
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop",
            description: "Goey chocolate brownie served warm with a scoop of vanilla ice cream."
        },
        {
            id: 33,
            name: "Tiramisu",
            category: "dessert",
            price: 249,
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=600&auto=format&fit=crop",
            description: "Layers of espresso-soaked ladyfingers and mascarpone cream."
        },
        {
            id: 34,
            name: "Ice Cream Sundae",
            category: "dessert",
            price: 149,
            rating: 4.6,
            image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600&auto=format&fit=crop",
            description: "Three scoops of ice cream with chocolate sauce and sprinkles."
        },
        {
            id: 42,
            name: "Crispy French Fries",
            category: "burger",
            price: 129,
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800",
            description: "Classic golden-brown fries, crispy on the outside and fluffy on the inside, lightly salted."
        },
        {
            id: 43,
            name: "Mango Cheesecake",
            category: "dessert",
            price: 229,
            rating: 4.8,
            image: "https://th.bing.com/th/id/OIP.pmY4KNfiIFWmjXRx_47vZAHaHa?w=184&h=184&c=7&r=0&o=7&pid=1.7&rm=3",
            // image: "https://images.unsplash.com/photo-1567327613485-fbc7bf196198?auto=format&fit=crop&q=80&w=800",
            description: "Creamy cheesecake layered with fresh mango pulp and a buttery biscuit crust."
        },
        {
            id: 44,
            name: "Fish Curry",
            category: "indian",
            price: 499,
            rating: 4.9,
            image: "data:image/jpeg;base64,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",
            // image: "https://img.taste.com.au/TFQ_zAsZ/taste/2017/06/lamb-rogan-josh-127388-1.jpg",
            // image: "https://images.unsplash.com/photo-1545247181-516773cae753?auto=format&fit=crop&q=80&w=800",
            description: "A classic Kashmiri dish of tender lamb slow-cooked in a rich gravy of yogurt, ginger, and aromatic spices."
        }
    ],
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    orders: JSON.parse(localStorage.getItem('orders')) || [],
    user: JSON.parse(localStorage.getItem('user')) || null,
    filters: {
        category: 'all',
        search: '',
        sort: 'default'
    }
};

/* =====================
   DOM Elements
===================== */
const elements = {
    menuGrid: document.getElementById('menu-grid'),
    cartSidebar: document.getElementById('cart-sidebar'),
    cartItems: document.getElementById('cart-items'),
    cartTotal: document.getElementById('cart-total'),
    cartSubtotal: document.getElementById('cart-subtotal'),
    cartDelivery: document.getElementById('cart-delivery'),
    cartTax: document.getElementById('cart-tax'),
    cartCount: document.getElementById('cart-count'),
    cartBtn: document.getElementById('cart-btn'),
    cartClose: document.getElementById('cart-close'),
    checkoutBtn: document.getElementById('checkout-btn'),
    navUser: document.getElementById('user-btn'),
    userName: document.getElementById('user-name'),
    authModal: document.getElementById('auth-modal'),
    authClose: document.getElementById('auth-close'),
    loginForm: document.getElementById('login-form'),
    regForm: document.getElementById('register-form'),
    searchBtn: document.getElementById('search-btn'),
    searchContent: document.getElementById('search-content'),
    searchClose: document.getElementById('search-close'),
    searchInput: document.getElementById('search-input'),
    categoryBtns: document.querySelectorAll('.category__btn'),
    priceSort: document.getElementById('price-sort'),
    productModal: document.getElementById('product-modal'),
    productModalBody: document.getElementById('product-modal-body'),
    productClose: document.getElementById('product-close'),
    overlay: document.getElementById('overlay'),
    // Checkout
    checkoutModal: document.getElementById('checkout-modal'),
    checkoutClose: document.getElementById('checkout-close'),
    checkoutForm: document.getElementById('checkout-form'),
    checkoutSummary: document.getElementById('checkout-summary'),
    // Order success
    orderSuccessModal: document.getElementById('order-success-modal'),
    orderSuccessDetails: document.getElementById('order-success-details'),
    orderSuccessCloseBtn: document.getElementById('order-success-close-btn'),
    // Orders sidebar
    ordersBtn: document.getElementById('orders-btn'),
    ordersSidebar: document.getElementById('orders-sidebar'),
    ordersClose: document.getElementById('orders-close'),
    ordersList: document.getElementById('orders-list'),
    // Contact form
    contactForm: document.getElementById('contact-form'),
};

/* =====================
   Initialization
===================== */
function init() {
    renderProducts();
    updateCartUI();
    checkUserStatus();
    setupEventListeners();
}

/* =====================
   Rendering
===================== */
function renderProducts() {
    let filtered = state.products.filter(p => {
        const matchesCategory = state.filters.category === 'all' || p.category === state.filters.category;
        const matchesSearch = p.name.toLowerCase().includes(state.filters.search.toLowerCase()) ||
            p.description.toLowerCase().includes(state.filters.search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (state.filters.sort === 'low-high') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (state.filters.sort === 'high-low') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (state.filters.sort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
        elements.menuGrid.innerHTML = `
            <div class="menu__empty">
                <ion-icon name="search-outline" style="font-size: 3rem; color: var(--text-color-light);"></ion-icon>
                <p>No items found. Try a different search or category.</p>
            </div>
        `;
        return;
    }

    elements.menuGrid.innerHTML = filtered.map(product => `
        <article class="card" data-id="${product.id}">
            <div class="card__img-wrapper">
                <img src="${product.image}" alt="${product.name}" class="card__img" loading="lazy">
                <span class="card__badge">${product.category}</span>
            </div>
            <div class="card__data">
                <h3 class="card__title">${product.name}</h3>
                <p class="card__desc">${product.description}</p>
                <div class="card__header">
                    <span class="card__price">₹${product.price}</span>
                    <div class="card__rating">
                        <ion-icon name="star"></ion-icon> ${product.rating}
                    </div>
                </div>
                <button class="card__button" onclick="openProductModal(${product.id})">
                    <ion-icon name="add-outline"></ion-icon>
                </button>
            </div>
        </article>
    `).join('');

    // Add fade-in animation
    document.querySelectorAll('.card').forEach((card, i) => {
        card.style.animationDelay = `${i * 0.05}s`;
        card.classList.add('card--animate');
    });
}

function updateCartUI() {
    elements.cartItems.innerHTML = state.cart.length ? state.cart.map(item => `
        <div class="cart__item">
            <img src="${item.image}" alt="${item.name}" class="cart__img">
            <div class="cart__details">
                <h3 class="cart__name">${item.name}</h3>
                <span class="cart__price">₹${(item.price * item.quantity).toFixed(0)}</span>
                <div class="cart__controls">
                    <div class="cart__action" onclick="updateQuantity(${item.cartId}, -1)">
                        <ion-icon name="remove-circle-outline"></ion-icon>
                    </div>
                    <span class="cart__quantity">${item.quantity}</span>
                    <div class="cart__action" onclick="updateQuantity(${item.cartId}, 1)">
                        <ion-icon name="add-circle-outline"></ion-icon>
                    </div>
                </div>
                <small style="color: #888; font-size: 0.75rem;">
                    ${item.size ? `Size: ${item.size}` : ''} 
                    ${item.extras && item.extras.length ? `| +${item.extras.join(', ')}` : ''}
                </small>
            </div>
             <div class="cart__remove" onclick="removeFromCart(${item.cartId})">
                <ion-icon name="trash-outline"></ion-icon>
            </div>
        </div>
    `).join('') : '<div class="cart__empty-msg"><ion-icon name="cart-outline" style="font-size:3rem;color:var(--text-color-light);"></ion-icon><p>Your cart is empty.</p></div>';

    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal > 0 ? (subtotal >= 500 ? 0 : 40) : 0;
    const tax = subtotal * 0.05;
    const total = subtotal + deliveryFee + tax;

    elements.cartSubtotal.innerText = `₹${subtotal.toFixed(0)}`;
    elements.cartDelivery.innerText = deliveryFee === 0 && subtotal > 0 ? 'FREE' : `₹${deliveryFee}`;
    elements.cartTax.innerText = `₹${tax.toFixed(0)}`;
    elements.cartTotal.innerText = `₹${total.toFixed(0)}`;
    elements.cartCount.innerText = state.cart.reduce((sum, item) => sum + item.quantity, 0);

    // Enable/disable checkout btn
    elements.checkoutBtn.disabled = state.cart.length === 0;

    localStorage.setItem('cart', JSON.stringify(state.cart));
}

function checkUserStatus() {
    if (state.user) {
        elements.userName.innerText = `Hi, ${state.user.name}`;
        elements.userName.style.display = 'inline';
    } else {
        elements.userName.style.display = 'none';
    }
}

function renderOrders() {
    if (state.orders.length === 0) {
        elements.ordersList.innerHTML = '<div class="orders__empty"><ion-icon name="receipt-outline" style="font-size:3rem;color:var(--text-color-light);"></ion-icon><p>No orders yet. Start ordering!</p></div>';
        return;
    }

    elements.ordersList.innerHTML = state.orders.slice().reverse().map(order => `
        <div class="order__card">
            <div class="order__card-header">
                <span class="order__id">#${order.id}</span>
                <span class="order__status order__status--${order.status}">${order.status}</span>
            </div>
            <div class="order__card-body">
                <p class="order__date">${new Date(order.date).toLocaleString('en-IN')}</p>
                <div class="order__items-preview">
                    ${order.items.map(item => `<span>${item.name} x${item.quantity}</span>`).join(', ')}
                </div>
                <div class="order__card-footer">
                    <span class="order__payment">${order.payment}</span>
                    <span class="order__total-amount">₹${order.total}</span>
                </div>
            </div>
        </div>
    `).join('');
}

/* =====================
   Logic
===================== */
window.openProductModal = (id) => {
    const product = state.products.find(p => p.id === id);
    if (!product) return;

    let currentPrice = product.price;
    let selectedSize = 'Medium';
    let selectedExtras = [];

    const renderModalContent = () => {
        elements.productModalBody.innerHTML = `
            <img src="${product.image}" style="width: 100%; height: 220px; object-fit: cover; border-radius: 1rem; margin-bottom: 1rem;">
            <h2 style="margin-bottom: 0.25rem; color: var(--title-color);">${product.name}</h2>
            <p style="font-size: 0.88rem; color: var(--text-color); margin-bottom: 0.75rem;">${product.description}</p>
            <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:1rem;">
                <span class="product-price-display">₹${currentPrice}</span>
                <span class="card__rating" style="font-size:0.85rem;"><ion-icon name="star"></ion-icon> ${product.rating}</span>
            </div>
            
            <div class="product-options">
                <div class="option-group">
                    <span class="option-title">Size</span>
                    <div>
                        <button class="option-btn size-btn ${selectedSize === 'Small' ? 'selected' : ''}" data-size="Small" data-mod="-30">Small (-₹30)</button>
                        <button class="option-btn size-btn ${selectedSize === 'Medium' ? 'selected' : ''}" data-size="Medium" data-mod="0">Medium</button>
                        <button class="option-btn size-btn ${selectedSize === 'Large' ? 'selected' : ''}" data-size="Large" data-mod="50">Large (+₹50)</button>
                    </div>
                </div>

                <div class="option-group">
                    <span class="option-title">Extras</span>
                    <div>
                        <button class="option-btn extra-btn ${selectedExtras.includes('Cheese') ? 'selected' : ''}" data-extra="Cheese" data-price="30">Xtra Cheese (+₹30)</button>
                        <button class="option-btn extra-btn ${selectedExtras.includes('Sauce') ? 'selected' : ''}" data-extra="Sauce" data-price="20">Special Sauce (+₹20)</button>
                    </div>
                </div>
            </div>

            <button class="button" style="width: 100%;" id="add-to-cart-modal-btn">
                <ion-icon name="cart-outline"></ion-icon> Add to Cart — ₹${currentPrice}
            </button>
        `;

        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedSize = btn.dataset.size;
                const mod = parseFloat(btn.dataset.mod);
                const base = product.price;
                const extraCost = selectedExtras.reduce((sum, ext) => sum + (ext === 'Cheese' ? 30 : 20), 0);
                currentPrice = base + mod + extraCost;
                renderModalContent();
            });
        });

        document.querySelectorAll('.extra-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const extra = btn.dataset.extra;
                const price = parseFloat(btn.dataset.price);
                if (selectedExtras.includes(extra)) {
                    selectedExtras = selectedExtras.filter(e => e !== extra);
                    currentPrice -= price;
                } else {
                    selectedExtras.push(extra);
                    currentPrice += price;
                }
                renderModalContent();
            });
        });

        document.getElementById('add-to-cart-modal-btn').addEventListener('click', () => {
            addToCart(product, {
                size: selectedSize,
                extras: selectedExtras,
                finalPrice: currentPrice
            });
            elements.productModal.classList.remove('active-modal');
        });
    };

    renderModalContent();
    elements.productModal.classList.add('active-modal');
};

function addToCart(product, options) {
    const newItem = {
        ...product,
        cartId: Date.now(),
        price: options.finalPrice,
        size: options.size,
        extras: options.extras,
        quantity: 1
    };
    state.cart.push(newItem);
    updateCartUI();

    // Show cart with overlay
    openSidebar('cart');

    // Show add-to-cart animation
    showToast(`${product.name} added to cart!`);
}

function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<ion-icon name="checkmark-circle-outline"></ion-icon> ${msg}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('toast--show'), 10);
    setTimeout(() => {
        toast.classList.remove('toast--show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

window.removeFromCart = (cartId) => {
    state.cart = state.cart.filter(item => item.cartId !== cartId);
    updateCartUI();
};

window.updateQuantity = (cartId, delta) => {
    const item = state.cart.find(item => item.cartId === cartId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(cartId);
    } else {
        updateCartUI();
    }
};

/* =====================
   Sidebar / Overlay
===================== */
function openSidebar(type) {
    if (type === 'cart') {
        elements.cartSidebar.classList.add('show-cart');
        elements.ordersSidebar.classList.remove('show-orders');
    } else if (type === 'orders') {
        elements.ordersSidebar.classList.add('show-orders');
        elements.cartSidebar.classList.remove('show-cart');
        renderOrders();
    }
    elements.overlay.classList.add('show-overlay');
}

function closeAllSidebars() {
    elements.cartSidebar.classList.remove('show-cart');
    elements.ordersSidebar.classList.remove('show-orders');
    elements.overlay.classList.remove('show-overlay');
}

/* =====================
   Checkout Flow
===================== */
function openCheckout() {
    if (state.cart.length === 0) return;

    // Pre-fill name if user is logged in
    if (state.user) {
        document.getElementById('checkout-name').value = state.user.name || '';
    }

    // Summary
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal >= 500 ? 0 : 40;
    const tax = subtotal * 0.05;
    const total = subtotal + deliveryFee + tax;

    elements.checkoutSummary.innerHTML = `
        <h3>Order Summary</h3>
        <div class="checkout__items">
            ${state.cart.map(item => `
                <div class="checkout__item-row">
                    <span>${item.name} x${item.quantity}</span>
                    <span>₹${(item.price * item.quantity).toFixed(0)}</span>
                </div>
            `).join('')}
        </div>
        <div class="checkout__totals">
            <div class="checkout__item-row">
                <span>Subtotal</span><span>₹${subtotal.toFixed(0)}</span>
            </div>
            <div class="checkout__item-row">
                <span>Delivery</span><span>${deliveryFee === 0 ? 'FREE' : '₹' + deliveryFee}</span>
            </div>
            <div class="checkout__item-row">
                <span>Tax (5%)</span><span>₹${tax.toFixed(0)}</span>
            </div>
            <div class="checkout__item-row checkout__grand-total">
                <span>Total</span><span>₹${total.toFixed(0)}</span>
            </div>
        </div>
    `;

    closeAllSidebars();
    elements.checkoutModal.classList.add('active-modal');
}

function placeOrder(e) {

    e.preventDefault();

    const name = document.getElementById('checkout-name').value;
    const phone = document.getElementById('checkout-phone').value;
    const address = document.getElementById('checkout-address').value;
    const pin = document.getElementById('checkout-pin').value;
    const payment = document.querySelector('input[name="payment"]:checked').value;

    const paymentLabels = { cod: 'Cash on Delivery', upi: 'UPI', card: 'Card' };

    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal >= 500 ? 0 : 40;
    const tax = subtotal * 0.05;
    const total = Math.round(subtotal + deliveryFee + tax);

    const order = {
        id: 'ORD' + Date.now().toString().slice(-6),
        date: new Date().toISOString(),
        items: state.cart.map(item => ({ name: item.name, quantity: item.quantity, price: item.price })),
        total: total,
        payment: paymentLabels[payment],
        address: `${name}, ${address}, PIN: ${pin}`,
        phone: phone,
        status: 'confirmed'
    };

    state.orders.push(order);
    localStorage.setItem('orders', JSON.stringify(state.orders));

    // Clear cart
    state.cart = [];
    localStorage.setItem('cart', JSON.stringify(state.cart));
    updateCartUI();

    // Close checkout, show success
    elements.checkoutModal.classList.remove('active-modal');
    showOrderSuccess(order);

    // Reset form
    elements.checkoutForm.reset();
}

function showOrderSuccess(order) {
    elements.orderSuccessDetails.innerHTML = `
        <div class="order-detail-row"><span>Order ID</span><strong>#${order.id}</strong></div>
        <div class="order-detail-row"><span>Amount</span><strong>₹${order.total}</strong></div>
        <div class="order-detail-row"><span>Payment</span><strong>${order.payment}</strong></div>
        <div class="order-detail-row"><span>Est. Delivery</span><strong>30-40 mins</strong></div>
    `;

    elements.orderSuccessModal.classList.add('active-modal');

    // Animate tracker steps
    const trackerSteps = document.querySelectorAll('.tracker__step');
    const trackerLines = document.querySelectorAll('.tracker__line');
    let step = 0;

    const interval = setInterval(() => {
        step++;
        if (step < trackerSteps.length) {
            trackerSteps[step].classList.add('active');
        }
        if (step - 1 < trackerLines.length) {
            trackerLines[step - 1].classList.add('active');
        }
        if (step >= trackerSteps.length) clearInterval(interval);
    }, 1200);
}

/* =====================
   Hero Slider
===================== */
const heroImages = [
    "https://static.vecteezy.com/system/resources/thumbnails/049/544/526/small/traditional-indian-thali-platter-presenting-various-curries-and-naan-bread-photo.jpg",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1760&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1760&auto=format&fit=crop",
    
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1760&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1760&auto=format&fit=crop",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfTwQaitSV8tVN_FcNYyvDMbTBvQVaK00h_Q&s"

];
let heroIndex = 0;
const heroImgElement = document.querySelector('.hero__img');

function startHeroSlider() {
    setInterval(() => {
        heroIndex = (heroIndex + 1) % heroImages.length;
        heroImgElement.style.opacity = '0';
        heroImgElement.style.transform = 'scale(0.95)';
        setTimeout(() => {
            heroImgElement.src = heroImages[heroIndex];
            heroImgElement.style.opacity = '1';
            heroImgElement.style.transform = 'scale(1)';
        }, 500);
    }, 4000);
}

/* =====================
   Event Listeners
===================== */
function setupEventListeners() {
    // Categories
    elements.categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.filters.category = btn.dataset.category;
            renderProducts();
        });
    });

    // Search
    elements.searchBtn.addEventListener('click', () => {
        elements.searchContent.classList.add('show-search');
        elements.searchInput.focus();
    });
    elements.searchClose.addEventListener('click', () => {
        elements.searchContent.classList.remove('show-search');
    });
    elements.searchInput.addEventListener('input', (e) => {
        state.filters.search = e.target.value;
        renderProducts();
    });

    // Sort
    elements.priceSort.addEventListener('change', (e) => {
        state.filters.sort = e.target.value;
        renderProducts();
    });

    // Cart
    elements.cartBtn.addEventListener('click', () => openSidebar('cart'));
    elements.cartClose.addEventListener('click', closeAllSidebars);
    elements.overlay.addEventListener('click', closeAllSidebars);

    // Orders
    elements.ordersBtn.addEventListener('click', () => openSidebar('orders'));
    elements.ordersClose.addEventListener('click', closeAllSidebars);

    // Checkout
    elements.checkoutBtn.addEventListener('click', openCheckout);
    elements.checkoutClose.addEventListener('click', () => elements.checkoutModal.classList.remove('active-modal'));
    elements.checkoutForm.addEventListener('submit', placeOrder);

    // Order success close
    elements.orderSuccessCloseBtn.addEventListener('click', () => {
        elements.orderSuccessModal.classList.remove('active-modal');
        // Reset tracker
        document.querySelectorAll('.tracker__step').forEach((s, i) => {
            if (i > 0) s.classList.remove('active');
        });
        document.querySelectorAll('.tracker__line').forEach(l => l.classList.remove('active'));
    });

    // Auth
    elements.navUser.addEventListener('click', () => {
        if (state.user) {
            if (confirm(`Logout from ${state.user.name}?`)) {
                state.user = null;
                localStorage.removeItem('user');
                checkUserStatus();
            }
        } else {
            elements.authModal.classList.add('active-modal');
        }
    });

    elements.authClose.addEventListener('click', () => elements.authModal.classList.remove('active-modal'));
    elements.productClose.addEventListener('click', () => elements.productModal.classList.remove('active-modal'));

    // Tab Switching
    const loginTab = document.getElementById('login-tab');
    const regTab = document.getElementById('register-tab');

    loginTab.addEventListener('click', () => {
        loginTab.classList.add('active');
        regTab.classList.remove('active');
        elements.loginForm.classList.add('active');
        elements.regForm.classList.remove('active');
    });

    regTab.addEventListener('click', () => {
        regTab.classList.add('active');
        loginTab.classList.remove('active');
        elements.regForm.classList.add('active');
        elements.loginForm.classList.remove('active');
    });

    // Forms
    elements.loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const errorMsg = document.getElementById('login-error');

        if (!email.includes('@')) {
            errorMsg.innerText = "Please enter a valid email.";
            return;
        }
        if (password.length < 6) {
            errorMsg.innerText = "Password must be at least 6 characters.";
            return;
        }

        errorMsg.innerText = "";
        state.user = { name: "Foodie", email };
        localStorage.setItem('user', JSON.stringify(state.user));
        checkUserStatus();
        elements.authModal.classList.remove('active-modal');
        showToast("Login Successful! Welcome back 🎉");
    });

    elements.regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        const errorMsg = document.getElementById('reg-error');

        if (name.length < 3) {
            errorMsg.innerText = "Name must be at least 3 characters.";
            return;
        }
        if (!email.includes('@')) {
            errorMsg.innerText = "Please enter a valid email.";
            return;
        }
        if (password.length < 6) {
            errorMsg.innerText = "Password must be at least 6 characters.";
            return;
        }

        state.user = { name, email };
        localStorage.setItem('user', JSON.stringify(state.user));
        checkUserStatus();
        elements.authModal.classList.remove('active-modal');
        showToast(`Welcome ${name}! Account created 🎉`);
    });

    // Contact form
    elements.contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast("Message sent successfully! We'll get back to you soon.");
        elements.contactForm.reset();
    });

    // Mobile Nav
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navClose = document.getElementById('nav-close');

    if (navToggle) navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'));
    if (navClose) navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'));

    // Close menu on link click
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => navMenu.classList.remove('show-menu'));
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const link = document.querySelector(`.nav__link[href*="${sectionId}"]`);
            if (link) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    link.classList.add('active-link');
                } else {
                    link.classList.remove('active-link');
                }
            }
        });

        // Header shadow on scroll
        const header = document.getElementById('header');
        if (scrollY > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    });
}

// Start App
init();
startHeroSlider();
