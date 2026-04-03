const menuData = {
    pages: {
        food: {
            categories: [
                { id: "petit-dejeuner", name: "Petit Déjeuner" },
                { id: "fast-food", name: "Fast Food" },
                { id: "pannuzzo", name: "Pannuzzo" },
                { id: "sucres-sales", name: "Crêpes & Gaufres" },
                { id: "patisserie", name: "Pâtisserie & Desserts" },
                { id: "affogato", name: "Affogato" },
                { id: "glace", name: "Glace" }
            ],
            items: [
                // PETIT DÉJEUNER
                { category: "petit-dejeuner", name: "KIDS", description: "Chocolat au lait, mini jus, grain d'or, mini gaufre ou mini pancake yaourt, toast beurée et confiture", price: "13.000" },
                { category: "petit-dejeuner", name: "CLASSIQUE", description: "Café au choix, jus, viennoiserie, yaourt, granola, eau 1/2L", price: "15.000" },
                { category: "petit-dejeuner", name: "HEALTHY", description: "Thé vert ou infusion, smoothie vert, yaourt bowl ou chia bowl, toast fromage avocat oeuf poché, omelette légumes, charcuterie, pain complet", price: "22.000" },
                { category: "petit-dejeuner", name: "BONJOUR (1 PRS)", description: "Café au choix, jus, viennoiserie, croissant salé, charcuterie, omelette fromage, mini pancake, gaufre chocolat", price: "28.000" },
                { category: "petit-dejeuner", name: "DUO KULT (2 PRS)", description: "2 Café, 2 jus, 2 yaourts granola, pancakes, gaufres, brownies, 2 toasts, omelette, brochettes, pizzas...", price: "55.000" },
                { category: "petit-dejeuner", name: "TUNISIEN (2 PRS)", description: "2 Café, 2 jus, bsissa, droa, ojja tunisienne, tastira, lben, toast salé, brik, fricassé, charcuterie, omelette", price: "50.000" },
                { category: "petit-dejeuner", name: "TURC (2 PRS)", description: "Café turc, jus, kounefa, ojja turk, légumes grillés, olives, safiha viande, charcuterie, omelette, sambousa", price: "50.000" },

                // FAST FOOD
                { category: "fast-food", name: "Tacos Chicken", description: "Poulet grillé, Potatos, Sauce façon Kült", price: "13.000" },
                { category: "fast-food", name: "Tacos Spicy", description: "Poulet pané spicy, Potatos, Sauce façon Kült", price: "14.000" },
                { category: "fast-food", name: "Tacos Mexicain", description: "Viande hachée, Potatos, Sauce façon Kült", price: "14.000" },
                { category: "fast-food", name: "Chicken Burger", description: "Poulet pané, Laitue, Oignon, Tomate, Fromage", price: "13.000" },
                { category: "fast-food", name: "Classic Beef Burger", description: "Viande, Laitue, Oignon, Tomate, Fromage, Bacon", price: "15.000" },
                { category: "fast-food", name: "Double Beef Burger", description: "Double viande, Oeuf, Laitue, Oignon, Tomate, Fromage, Bacon", price: "17.000" },
                { category: "fast-food", name: "Makloub Escalope Grillée", description: "Pâte avec fromage", price: "12.000" },
                { category: "fast-food", name: "Makloub Escalope Panée", description: "", price: "13.000" },
                { category: "fast-food", name: "Baguette Farcie Escalope Panée", description: "Escalope panée, Champignon, Jambon, Fromage", price: "15.000" },

                // PANNUZZO
                { category: "pannuzzo", name: "Curry", description: "Poulet Paniné, Sauce Fromage, Frites, Roquette", price: "14.000" },
                { category: "pannuzzo", name: "Tandoori", description: "Escalope de poulet marinée au curry, Frites, Roquette", price: "14.000" },
                { category: "pannuzzo", name: "Radical", description: "Escalope de poulet marinée au curry, Frites, Roquette", price: "15.000" },
                { category: "pannuzzo", name: "Régal", description: "Viande hachée, oeuf, Fromage, Roquette", price: "16.000" },
                { category: "pannuzzo", name: "Spécial Kult", description: "Emincé de poulet marinée au crèmeuse de champignon, Fromage, Roquette", price: "17.000" },
                { category: "pannuzzo", name: "Crunchy", description: "Poulet pannée, sauce fromage, jambon, roquette", price: "16.000" },

                // CRÊPES & GAUFRES
                { category: "sucres-sales", name: "Crêpe Sucrée Nutella", description: "", price: "14.000" },
                { category: "sucres-sales", name: "Crêpe Sucrée Speculoos Banane", description: "", price: "14.000" },
                { category: "sucres-sales", name: "Crêpe Sucrée Nutella Fruits de Saison", description: "", price: "16.000" },
                { category: "sucres-sales", name: "Crêpe Sucrée Spécial Kült", description: "(spécialité chef)", price: "20.000" },
                { category: "sucres-sales", name: "Crêpe Salée Tunisienne", description: "(Thon, oeufs, légumes)", price: "15.000" },
                { category: "sucres-sales", name: "Crêpe Salée Mexicaine", description: "(Légumes, viande hachée)", price: "15.000" },
                { category: "sucres-sales", name: "Pancake Pistache", description: "(Nutella, pistache)", price: "18.000" },
                { category: "sucres-sales", name: "Pain Perdu Nutella", description: "", price: "12.000" },
                { category: "sucres-sales", name: "Pain Perdu Speculoos Noisette", description: "", price: "14.000" },

                // PÂTISSERIE & DESSERTS
                { category: "patisserie", name: "Fondant au Chocolat", description: "", price: "11.000" },
                { category: "patisserie", name: "Fondant Pistache", description: "", price: "13.000" },
                { category: "patisserie", name: "Tiramisu Classique", description: "", price: "13.000" },
                { category: "patisserie", name: "Tiramisu Spéculoos / Nutella / Bueno", description: "", price: "15.000" },
                { category: "patisserie", name: "Tiramisu Spécial", description: "(Pistache, Ferrero)", price: "15.000" },
                { category: "patisserie", name: "Cheesecake Classique", description: "", price: "13.000" },
                { category: "patisserie", name: "Cheesecake San Sebastian", description: "", price: "14.000" },
                { category: "patisserie", name: "Cheesecake San Sebastian Pistache", description: "", price: "16.000" },
                { category: "patisserie", name: "Cheesecake San Sebastian Spéculoos", description: "", price: "15.000" },
                { category: "patisserie", name: "Gâteau Pistache", description: "", price: "16.000" },
                { category: "patisserie", name: "Gâteau Noisette Chocolat", description: "", price: "15.000" },
                { category: "patisserie", name: "Assiette de Fruits", description: "", price: "20.000" },
                { category: "patisserie", name: "Plat de Fruits", description: "", price: "30.000" },

                // AFFOGATO
                { category: "affogato", name: "Vanille", description: "", price: "12.000" },
                { category: "affogato", name: "Nutella", description: "", price: "12.000" },
                { category: "affogato", name: "Noisette", description: "", price: "13.000" },
                { category: "affogato", name: "Pistache", description: "", price: "15.000" },
                { category: "affogato", name: "Banana Split", description: "", price: "17.000" },

                // GLACE
                { category: "glace", name: "Coupe 2 Boules", description: "(Chantilly, Biscuit, Fruits)", price: "11.000" },
                { category: "glace", name: "Coupe 2 Boules Fruits Secs", description: "(Chantilly, Biscuit, Fruits, Fruits Secs)", price: "13.000" },
                { category: "glace", name: "Coupe 3 Boules", description: "(Chantilly, Biscuit, Fruits)", price: "13.000" },
                { category: "glace", name: "Coupe 3 Boules Fruits Secs", description: "(Chantilly, Biscuit, Fruits, Fruits Secs)", price: "15.000" }
            ]
        },
        drinks: {
            categories: [
                { id: "cafes", name: "Cafés" },
                { id: "chocolat", name: "Chocolat" },
                { id: "thes", name: "Thés" },
                { id: "frappuccino", name: "Frappuccino" },
                { id: "freakshakes", name: "Freakshakes" },
                { id: "milkshakes", name: "Milkshakes" },
                { id: "smoothies", name: "Smoothies & Detox" },
                { id: "jus", name: "Jus" },
                { id: "mojito", name: "Mojito & Cocktail" },
                { id: "soft", name: "Soft Drink" }
            ],
            items: [
                // CAFES
                { category: "cafes", name: "Expresso", description: "", price: "5.000" },
                { category: "cafes", name: "Americano", description: "", price: "5.500" },
                { category: "cafes", name: "Cappuccin", description: "", price: "5.000" },
                { category: "cafes", name: "Néscafé au lait", description: "", price: "5.500" },
                { category: "cafes", name: "Café crème", description: "", price: "5.500" },
                { category: "cafes", name: "Cappuccino", description: "", price: "5.500" },
                { category: "cafes", name: "Café glacé à l'americaine", description: "", price: "8.000" },
                { category: "cafes", name: "Café liegeois", description: "", price: "9.000" },
                { category: "cafes", name: "Café turc", description: "", price: "10.000" },
                { category: "cafes", name: "Macchiato caraml", description: "Spéciale", price: "9.000" },
                { category: "cafes", name: "Nutella expresso", description: "Spéciale", price: "8.000" },
                { category: "cafes", name: "Arome café", description: "(Tiramisu, marocain, speculoos)", price: "8.000" },
                { category: "cafes", name: "Spécialité Kült", description: "(Café au choix, arome au choix, nestlé, glace, chantilly, biscuit)", price: "14.500" },

                // CHOCOLAT
                { category: "chocolat", name: "Chocolat au lait", description: "", price: "7.000" },
                { category: "chocolat", name: "Chocolat Glacé", description: "", price: "10.000" },
                { category: "chocolat", name: "Chocolat Chaud", description: "", price: "11.000" },
                { category: "chocolat", name: "Chocolat Chaud Fruits", description: "", price: "13.000" },
                { category: "chocolat", name: "Chocolat Chaud Chantilly", description: "", price: "12.000" },
                { category: "chocolat", name: "Spécialité Kult", description: "(Spécialité barman)", price: "14.000" },

                // THES
                { category: "thes", name: "Thé Menthe", description: "", price: "5.500" },
                { category: "thes", name: "Thé infusion", description: "", price: "10.000" },
                { category: "thes", name: "Thé aux Amandes", description: "", price: "10.000" },
                { category: "thes", name: "Thé aux pignons", description: "", price: "15.000" },
                { category: "thes", name: "Thé baklawa", description: "", price: "15.000" },

                // FRAPPUCCINO
                { category: "frappuccino", name: "Frappuccino Caramel", description: "", price: "11.000" },
                { category: "frappuccino", name: "Frappuccino Mocha", description: "", price: "11.000" },
                { category: "frappuccino", name: "Frappuccino Nutella", description: "", price: "13.000" },
                { category: "frappuccino", name: "Frappuccino Snickers", description: "", price: "14.000" },
                { category: "frappuccino", name: "Frappuccino Speculoos", description: "", price: "14.000" },
                { category: "frappuccino", name: "Frappuccino Oreo", description: "", price: "14.000" },
                { category: "frappuccino", name: "Frappuccino Strawberry", description: "", price: "13.000" },
                { category: "frappuccino", name: "Frappuccino Nutella Banane", description: "", price: "13.000" },
                { category: "frappuccino", name: "Frappuccino Fruits de Bois", description: "", price: "13.000" },

                // FREAKSHAKES
                { category: "freakshakes", name: "Caramel Pop Shake", description: "(Caramel au beurre salé, Snickers, Donuts ou Brownies)", price: "15.000" },
                { category: "freakshakes", name: "Fruity", description: "(À base de fruits, Donuts ou Brownies)", price: "17.000" },
                { category: "freakshakes", name: "Nutella Addict", description: "(Nutella, Banane, Cookies, Donuts ou Brownies)", price: "17.000" },
                { category: "freakshakes", name: "Provocation", description: "(Milka, Oreo, Kinder Bueno, Nutella, Donuts ou Brownies)", price: "18.000" },
                { category: "freakshakes", name: "Speculoos", description: "(Pate Speculoos, Oreo, Kinder Bueno, Lotus, Donuts ou Brownies)", price: "18.000" },

                // MILKSHAKES
                { category: "milkshakes", name: "Classiques", description: "(Vanille, Fraise, Fruits Rouges, Chocolat, Noisettes, Caramel)", price: "12.000" },
                { category: "milkshakes", name: "Brownies", description: "", price: "10.000" },
                { category: "milkshakes", name: "Oreo", description: "", price: "13.000" },
                { category: "milkshakes", name: "Nutella", description: "", price: "13.000" },
                { category: "milkshakes", name: "Spéculoos", description: "", price: "13.000" },
                { category: "milkshakes", name: "Full Chocolate", description: "(Snickers, Bueno, Bounty, Milka)", price: "15.000" },
                { category: "milkshakes", name: "Ferrero", description: "", price: "14.000" },
                { category: "milkshakes", name: "Nutella Banane", description: "", price: "15.000" },
                { category: "milkshakes", name: "Banane Amandes", description: "", price: "14.000" },
                { category: "milkshakes", name: "Pistaches", description: "", price: "16.000" },

                // SMOOTHIES
                { category: "smoothies", name: "Smoothies Bowl à la Fraise", description: "(Fraise, Banane, Amandes, Dattes)", price: "16.000" },
                { category: "smoothies", name: "Paradise", description: "(Fruit de passion)", price: "16.000" },
                { category: "smoothies", name: "Fruits rouges", description: "", price: "12.000" },
                { category: "smoothies", name: "Piña Colada Double", description: "", price: "12.000" },
                { category: "smoothies", name: "Green", description: "(Citron vert, Menthe frappée)", price: "12.000" },
                { category: "smoothies", name: "Red Yellow", description: "(Citron, Fraise)", price: "13.000" },
                { category: "smoothies", name: "Banane", description: "(Banane, Caramel)", price: "14.000" },
                { category: "smoothies", name: "Tropical Twist", description: "(Mangue, Banane, Ananas)", price: "15.000" },
                { category: "smoothies", name: "Detox Green", description: "(Epinard, Pomme, Kiwi)", price: "11.000" },
                { category: "smoothies", name: "Detox Red", description: "(Betterave, Citron, Pomme)", price: "11.000" },

                // JUS
                { category: "jus", name: "Orange", description: "", price: "9.000" },
                { category: "jus", name: "Fraise", description: "", price: "10.000" },
                { category: "jus", name: "Lait de Fraise", description: "", price: "11.000" },
                { category: "jus", name: "Fruits de Saison", description: "", price: "13.000" },
                { category: "jus", name: "Kiwi Banane", description: "", price: "11.000" },
                { category: "jus", name: "Fraise Banane", description: "", price: "11.000" },
                { category: "jus", name: "Citron Fraise", description: "", price: "12.000" },
                { category: "jus", name: "Ananas Banane", description: "", price: "14.000" },
                { category: "jus", name: "Grenade de Saison", description: "", price: "10.000" },
                { category: "jus", name: "Pamplemousse", description: "", price: "10.000" },

                // MOJITO & COCKTAIL (Existing + kept for consistency)
                { category: "mojito", name: "Mojito Virgin", description: "(Menthe fraîche, citron, sirop mojito)", price: "12.000" },
                { category: "mojito", name: "Mojito Apple", description: "(Pomme)", price: "13.000" },
                { category: "mojito", name: "Mojito Passion Fruit", description: "(Menthe fraîche, citron, fruits de passion)", price: "17.000" },
                { category: "mojito", name: "Cocktail VIP Fruits", description: "(Fruits de saison, chantilly, biscuits)", price: "14.000" },

                // SOFT DRINK
                { category: "soft", name: "Eau minérale 0,5L", description: "", price: "2.800" },
                { category: "soft", name: "Eau minérale 1L", description: "", price: "4.100" },
                { category: "soft", name: "Eau gazeuse 1L", description: "", price: "4.100" },
                { category: "soft", name: "Eau gazeuse 0,5L", description: "", price: "2.800" },
                { category: "soft", name: "Soda", description: "", price: "5.000" },
                { category: "soft", name: "Energy Drink", description: "", price: "13.000" },
                { category: "soft", name: "Sharak Redbull", description: "", price: "13.000" },
                { category: "soft", name: "Citronnade", description: "", price: "10.000" },
                { category: "soft", name: "Citronnade Menthe", description: "", price: "12.000" },
                { category: "soft", name: "Citronnade aux Amandes", description: "", price: "14.000" },
                { category: "soft", name: "Citronnade Glacée", description: "", price: "14.000" }
            ]
        }
    }
};


let currentPage = 'food';
let cart = [];
document.addEventListener('DOMContentLoaded', () => {
    const navBar = document.getElementById('category-nav');
    const menuContainer = document.getElementById('menu-container');
    const btnFood = document.getElementById('btn-food');
    const btnDrinks = document.getElementById('btn-drinks');

    function renderPage(pageKey) {
        navBar.innerHTML = '';
        menuContainer.innerHTML = '';
        
        const data = menuData.pages[pageKey];

        // 1. Render Navigation
        data.categories.forEach((cat, index) => {
            const btn = document.createElement('button');
            btn.classList.add('nav-btn');
            if(index === 0) btn.classList.add('active');
            btn.dataset.target = cat.id;
            btn.textContent = cat.name;
            
            btn.addEventListener('click', () => {
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const targetEl = document.getElementById(cat.id);
                if(targetEl) {
                    const offset = 180;
                    const bodyRect = document.body.getBoundingClientRect().top;
                    const elementRect = targetEl.getBoundingClientRect().top;
                    const elementPosition = elementRect - bodyRect;
                    const offsetPosition = elementPosition - offset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            });
            
            navBar.appendChild(btn);
        });

        // 2. Render Menu Categories and Items
        data.categories.forEach(cat => {
            const section = document.createElement('section');
            section.id = cat.id;
            section.classList.add('menu-section');
            
            const banner = document.createElement('div');
            banner.classList.add('category-banner');
            banner.innerHTML = `<h2>${cat.name}</h2>`;
            section.appendChild(banner);

            const grid = document.createElement('div');
            grid.classList.add('menu-grid');

            const items = data.items.filter(item => item.category === cat.id);
            items.forEach(item => {
                const card = document.createElement('div');
                card.classList.add('menu-card');
                
                card.innerHTML = `
                    <div class="card-header">
                        <h3 class="item-name">${item.name}</h3>
                        <span class="item-price">${item.price} <small>TND</small></span>
                    </div>
                    ${item.description ? `<p class="item-desc">${item.description}</p>` : ''}
                    <button class="add-to-cart-btn" data-name="${item.name}" data-price="${item.price}">Ajouter au panier</button>
                `;
                grid.appendChild(card);
            });

            section.appendChild(grid);
            menuContainer.appendChild(section);
        });
        
        // Attach event listeners to Add to Cart buttons
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const name = e.target.getAttribute('data-name');
                const price = parseFloat(e.target.getAttribute('data-price'));
                addToCart(name, price);
            });
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 2.5 Search functionality
    const searchInput = document.getElementById('menu-search');
    
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase().trim();
        const sections = document.querySelectorAll('.menu-section');
        
        sections.forEach(section => {
            const cards = section.querySelectorAll('.menu-card');
            let hasVisibleCards = false;
            
            cards.forEach(card => {
                const itemName = card.querySelector('.item-name').textContent.toLowerCase();
                const itemDesc = card.querySelector('.item-desc') ? card.querySelector('.item-desc').textContent.toLowerCase() : '';
                
                if (itemName.includes(term) || itemDesc.includes(term)) {
                    card.style.display = 'block';
                    hasVisibleCards = true;
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Hide section entirely if no cards match
            if (hasVisibleCards) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
    });

    // Toggle logic
    btnFood.addEventListener('click', () => {
        if (currentPage === 'food') return;
        currentPage = 'food';
        btnFood.classList.add('active');
        btnDrinks.classList.remove('active');
        searchInput.value = ''; // Reset search
        renderPage('food');
    });

    btnDrinks.addEventListener('click', () => {
        if (currentPage === 'drinks') return;
        currentPage = 'drinks';
        btnDrinks.classList.add('active');
        btnFood.classList.remove('active');
        searchInput.value = ''; // Reset search
        renderPage('drinks');
    });

    // Initial render
    renderPage(currentPage);

    // Theme toggle logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');
    
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
        document.body.classList.add('light-theme');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        
        let theme = 'dark';
        if (document.body.classList.contains('light-theme')) {
            theme = 'light';
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }
        localStorage.setItem('theme', theme);
    });

    // 3. Scroll spy
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('.menu-section');
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.target === current) {
                btn.classList.add('active');
                // Center button in nav
                btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        });
    });

    // 4. Cart Logic
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartToggleBtn = document.getElementById('cart-toggle-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartBadge = document.getElementById('cart-badge');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const reserveBtn = document.getElementById('reserve-btn');

    function toggleCart() {
        cartSidebar.classList.toggle('active');
        cartOverlay.classList.toggle('active');
    }

    cartToggleBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);

    function addToCart(name, price) {
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.qty += 1;
        } else {
            cart.push({ name, price, qty: 1 });
        }
        updateCartUI();
    }

    window.changeCartQty = function(name, delta) {
        const itemIndex = cart.findIndex(item => item.name === name);
        if (itemIndex > -1) {
            cart[itemIndex].qty += delta;
            if (cart[itemIndex].qty <= 0) {
                cart.splice(itemIndex, 1);
            }
            updateCartUI();
        }
    }

    function updateCartUI() {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        let count = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            total += itemTotal;
            count += item.qty;

            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${itemTotal.toFixed(3)} TND</p>
                </div>
                <div class="cart-item-actions">
                    <button class="cart-qty-btn" onclick="changeCartQty('${item.name.replace(/'/g, "\\'")}', -1)">-</button>
                    <span class="cart-qty">${item.qty}</span>
                    <button class="cart-qty-btn" onclick="changeCartQty('${item.name.replace(/'/g, "\\'")}', 1)">+</button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });

        cartBadge.textContent = count;
        cartTotalPrice.innerHTML = `${total.toFixed(3)} <small>TND</small>`;
    }

    reserveBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Votre panier est vide. Veuillez ajouter des articles avant de réserver.");
            return;
        }
        
        let message = "Bonjour Kult, voici ma réservation:\\n\\n";
        cart.forEach(item => {
            message += `- ${item.qty}x ${item.name}\\n`;
        });
        message += `\\nTotal attendu : ${cartTotalPrice.textContent.replace('TND', '').trim()} TND`;

        // Encode and open WhatsApp or Alert
        const whatsappUrl = `https://wa.me/21600000000?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        // Clear cart after reservation
        cart = [];
        updateCartUI();
        toggleCart();
    });

});
