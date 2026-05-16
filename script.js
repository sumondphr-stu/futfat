let cart = [];
let allProducts = []; // To store product data for search and initial rendering

// Define default products centrally
const defaultProductsData = [
    // Gadgets (from index.html)
    { id: 1, name: 'Smart Watch', price: 1200, image: 'image/w1.webp', category: 'gadget', subCategory: 'watch' },
    { id: 2, name: 'Headphones', price: 850, image: 'image/headphone.webp', category: 'gadget', subCategory: 'headphone' },
    { id: 3, name: 'Game pad', price: 15000, image: 'image/w1.webp', category: 'gadget', subCategory: 'gaming' },
    { id: 4, name: 'Optical Mouse', price: 450, image: 'image/mouse.jpg', category: 'gadget', subCategory: 'mouse' },
    // Electronics (from index.html)
    { id: 5, name: 'Laptop', price: 45000, image: 'image/laptop.jpg', category: 'electronics', subCategory: 'laptop' },
    { id: 6, name: 'Digital Camera', price: 3200, image: 'image/camera.jpg', category: 'electronics', subCategory: 'camera' },
    { id: 7, name: 'Stylish T-shirt', price: 550, image: 'image/shirt.jpg', category: 'fashion', subCategory: 'men' },
    { id: 8, name: 'LED Monitor', price: 8500, image: 'image/monitor.jpg', category: 'electronics', subCategory: 'monitor' },
    // Fashion & Lifestyle (from index.html)
    { id: 9, name: 'Sneakers', price: 2200, image: 'image/shoe.jpg', category: 'fashion', subCategory: 'shoe' },
    { id: 10, name: 'Travel Bag', price: 1800, image: 'image/bag.jpg', category: 'fashion', subCategory: 'bag' },
    { id: 11, name: 'Sunglasses', price: 900, image: 'image/sun glass.jpg', category: 'fashion', subCategory: 'sunglass' },
    { id: 12, name: 'Analog Watch', price: 1500, image: 'image/watch.jpg', category: 'fashion', subCategory: 'analog' },
    // Cosmetics (from index.html)
    { id: 13, name: 'Matte Lipstick', price: 450, image: 'image/lip.jfif', category: 'cosmetics', subCategory: 'lipstick' },
    { id: 14, name: 'Liquid Foundation', price: 850, image: 'image/founder.jfif', category: 'cosmetics', subCategory: 'makeup' },
    { id: 15, name: 'Gentle Face Wash', price: 350, image: 'image/download.jfif', category: 'cosmetics', subCategory: 'facewash' },
    { id: 16, name: 'Luxury Perfume', price: 2500, image: 'image/lux.jfif', category: 'cosmetics', subCategory: 'perfume' },
    // Health & Care (from index.html)
    { id: 17, name: 'Pulse Oximeter', price: 1200, image: 'image/health1.jpg', category: 'health', subCategory: 'oximeter' },
    { id: 18, name: 'First Aid Kit', price: 500, image: 'image/health2.jpg', category: 'health', subCategory: 'firstaid' },
    { id: 19, name: 'BP Monitor', price: 1500, image: 'image/health3.jpg', category: 'health', subCategory: 'bp' },
    { id: 20, name: 'Hand Sanitizer', price: 300, image: 'image/health4.jpg', category: 'health', subCategory: 'supplement' },
    // Additional products from category pages (unique ones)
    { id: 21, name: 'Smart Watch Premium', price: 2500, image: 'image/w1.webp', category: 'gadget' },
    { id: 22, name: 'Advanced Laptop', price: 55000, image: 'image/laptop.jpg', category: 'electronics' },
    { id: 23, name: 'Premium Sneakers', price: 3500, image: 'image/shoe.jpg', category: 'fashion' },
    { id: 24, name: 'Hydrating Lip Balm', price: 250, image: 'image/lip.jfif', category: 'cosmetics' },
    { id: 25, name: 'SPF 50 Sunscreen', price: 1200, image: 'image/founder.jfif', category: 'cosmetics' },
    { id: 26, name: 'Deep Moisturizer', price: 900, image: 'image/download.jfif', category: 'cosmetics' },
    { id: 27, name: 'Floral Body Mist', price: 800, image: 'image/lux.jfif', category: 'cosmetics' },
    { id: 28, name: 'Shine Lip Gloss', price: 350, image: 'image/lip.jfif', category: 'cosmetics' },
    { id: 29, name: 'Gentle Face Scrub', price: 400, image: 'image/download.jfif', category: 'cosmetics' },
    { id: 30, name: 'Digital BP Monitor', price: 2200, image: 'image/health3.jpg', category: 'health' },
];

// Initialize category visibility settings in localStorage
function initializeCategoryVisibility() {
    let visibility = JSON.parse(localStorage.getItem('categoryVisibility') || '{}');
    const defaultIds = ['gadget', 'electronics', 'fashion', 'cosmetics', 'health', 'home'];
    const customCats = JSON.parse(localStorage.getItem('customCategories') || '[]');
    const categories = [...defaultIds, ...customCats.map(c => c.id)];

    let changed = false;
    categories.forEach(cat => {
        if (visibility[cat] === undefined) {
            visibility[cat] = true; // Default to visible
            changed = true;
        }
    });

    if (changed) {
        localStorage.setItem('categoryVisibility', JSON.stringify(visibility));
    }
}

// Function to toggle category visibility
function toggleCategoryVisibility(categoryName) {
    let visibility = JSON.parse(localStorage.getItem('categoryVisibility') || '{}');
    visibility[categoryName] = !visibility[categoryName]; // Toggle the state
    localStorage.setItem('categoryVisibility', JSON.stringify(visibility));
    renderProductGalleries(); // Re-render products to reflect changes on the frontend
}

function addToCart(name, price, image) {
    // চেক করা হচ্ছে পণ্যটি আগে থেকেই কার্টে আছে কি না
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    updateCartUI();
    alert(`"${name}" successfully added to cart!`); // Changed alert to English for consistency
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('cart-overlay').classList.toggle('active');
}

function showCheckoutForm() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    toggleCart(); // Close the sidebar
    document.getElementById('checkout-modal').classList.add('active');
    calculateShipping();
}

function closeCheckoutForm() {
    document.getElementById('checkout-modal').classList.remove('active');
}

function calculateShipping() {
    const district = document.getElementById('cust-district').value;
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let shipping = 0;
    if (district !== "") {
        shipping = (district === 'Dhaka') ? 70 : 130;
    }

    const subtotalEl = document.getElementById('checkout-subtotal');
    const shippingEl = document.getElementById('checkout-shipping');
    const totalEl = document.getElementById('checkout-final-total');

    if (subtotalEl) subtotalEl.innerText = subtotal;
    if (shippingEl) shippingEl.innerText = shipping;
    if (totalEl) totalEl.innerText = subtotal + shipping;
}

function toggleServiceModal() {
    document.getElementById('service-modal').classList.toggle('active');
}

function toggleAboutModal() {
    document.getElementById('about-modal').classList.toggle('active');
}

function toggleContactModal() {
    document.getElementById('contact-modal').classList.toggle('active');
}

function toggleLoginModal() {
    document.getElementById('login-modal').classList.toggle('active');
}

function handleLogin(event) {
    event.preventDefault();
    alert("Login successful! Welcome back.");
    toggleLoginModal();
}

function handleCheckout(event) {
    event.preventDefault();
    console.log("handleCheckout function triggered."); // ডিবাগিং এর জন্য যোগ করা হয়েছে
    
    const mobile = document.getElementById('cust-mobile').value;
    console.log("Mobile number entered:", mobile, "Length:", mobile.length); // ডিবাগিং এর জন্য যোগ করা হয়েছে

    if (mobile.length !== 11 || isNaN(mobile) || !mobile.startsWith('01')) { // 01 দিয়ে শুরু হচ্ছে কিনা তাও চেক করা হলো
        alert("Please enter a valid 11-digit mobile number!");
        return;
    }

    // সরাসরি কার্ট থেকে টোটাল ক্যালকুলেট করা হচ্ছে (নিরাপদ পদ্ধতি)
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = document.getElementById('cust-district').value === 'Dhaka' ? 70 : 130;
    const orderTotal = subtotal + shipping;

    const orderData = {
        id: Date.now(),
        name: document.getElementById('cust-name').value,
        mobile: document.getElementById('cust-mobile').value,
        address: document.getElementById('cust-address').value,
        ps: document.getElementById('cust-ps').value,
        district: document.getElementById('cust-district').value,
        division: document.getElementById('cust-division').value,
        message: document.getElementById('cust-message').value,
        items: [...cart],
        total: orderTotal,
        date: new Date().toLocaleString(),
        status: 'Pending'
    };

    // LocalStorage এ অর্ডার সেভ করা যাতে অ্যাডমিন প্যানেলে দেখা যায়
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));

    alert(`ধন্যবাদ ${orderData.name}!\nআপনার অর্ডারটি FutFat.com এ গ্রহণ করা হয়েছে।`);
    
    cart = []; // Clear cart
    updateCartUI();
    closeCheckoutForm();
    
    // সরাসরি অ্যাডমিন পেজের ফাংশন কল করা (যদি থাকে)
    if (typeof loadOrders === 'function') {
        loadOrders();
    }
}

function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    
    // পরিমাণ ০ হলে পণ্যটি কার্ট থেকে সরিয়ে ফেলা হবে
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const countElement = document.getElementById('cart-count');
    const totalElement = document.getElementById('cart-total');
    
    container.innerHTML = '';
    let total = 0;
    let totalCount = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        totalCount += item.quantity;

        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>${item.price} BDT</p>
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                </div>
            </div>
        `;
    });

    if (countElement) countElement.innerText = totalCount;
    if (totalElement) totalElement.innerText = total;
}

// হিরো সেকশন ব্যাকগ্রাউন্ড স্লাইডার
const heroSection = document.querySelector('.hero');
let bgImages = [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000',
    'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1000'
];

function loadHeroSliderImages() {
    const stored = JSON.parse(localStorage.getItem('heroSliderImages') || '[]');
    const validImages = stored.filter(img => img !== null && img !== undefined && img !== '');
    if (validImages.length > 0) {
        bgImages = validImages;
    }
}

let currentImageIndex = 0;

function changeHeroBackground() {
    if (!heroSection || bgImages.length === 0) return;
    currentImageIndex = (currentImageIndex + 1) % bgImages.length;
    heroSection.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${bgImages[currentImageIndex]}')`;
}

// প্রতি ৩ সেকেন্ড (৩০০০ মিলি-সেকেন্ড) পর পর ছবি পরিবর্তন হবে
setInterval(changeHeroBackground, 3000);


// --- New Functionality ---
// Function to render all products (default and custom) into their respective galleries
function renderProductGalleries() {
    const customProducts = JSON.parse(localStorage.getItem('customProducts') || '[]');
    const combinedProducts = [...defaultProductsData, ...customProducts];
    const categoryVisibility = JSON.parse(localStorage.getItem('categoryVisibility') || '{}'); // Get visibility settings

    // ডাইনামিক ক্যাটাগরি লিস্ট তৈরি
    const defaultIds = ['gadget', 'electronics', 'fashion', 'cosmetics', 'health', 'home'];
    const customCats = JSON.parse(localStorage.getItem('customCategories') || '[]');
    const defaultOverrides = JSON.parse(localStorage.getItem('defaultCategoryOverrides') || '{}');

    const allSystemCategories = [
        ...defaultIds.map(id => {
            const override = defaultOverrides[id] || {};
            const defaultNames = { gadget:'Gadget', electronics:'Electronics', fashion:'Fashion & Lifestyle', cosmetics:'Cosmetics', health:'Health & Care', home:'Home & Living' };
            return { id: id, name: override.name || defaultNames[id], image: override.image || null };
        }),
        ...customCats
    ];

    // Determine if this is the main index page
    const isIndexPage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('Shop/') || window.location.pathname === '';

    // হোমপেজে নতুন সেকশনগুলো ডাইনামিকালি ইনজেক্ট করা
    if (isIndexPage) {
        const main = document.querySelector('main');
        const customSubs = JSON.parse(localStorage.getItem('customSubCategories') || '[]');

        allSystemCategories.forEach(cat => {
            let sectionHeader = document.getElementById(`${cat.id}-sec`);
            let subGrid = sectionHeader ? sectionHeader.nextElementSibling : null;
            
            // সেটিংস অনুযায়ী সেকশন হাইড বা শো করা
            const isVisible = categoryVisibility[cat.id] !== false;

            if (!isVisible) {
                if (sectionHeader) sectionHeader.style.display = 'none';
                if (subGrid && subGrid.classList.contains('sub-cat-grid')) subGrid.style.display = 'none';
                const container = document.getElementById(`${cat.id}-list`);
                if (container) container.style.display = 'none';
                return; // এই ক্যাটাগরির জন্য বাকি কাজ বন্ধ
            }

            if (!sectionHeader) {
                sectionHeader = document.createElement('h3');
                sectionHeader.id = `${cat.id}-sec`;
                sectionHeader.innerText = `${cat.name} Collection`;
                sectionHeader.style.marginTop = '60px';
                sectionHeader.style.textAlign = 'center';
                main.appendChild(sectionHeader);

                subGrid = document.createElement('div');
                subGrid.className = 'sub-cat-grid';
                main.appendChild(subGrid);

                const container = document.createElement('div');
                container.className = 'product-container';
                container.id = `${cat.id}-list`;
                container.style.display = 'none'; // হোমপেজে কাস্টম সেকশনের লিস্ট শুরুতে লুকিয়ে রাখা
                main.appendChild(container);
            }

            // সাব-ক্যাটাগরি রেন্ডার করা (যদি অ্যাডমিন থেকে যোগ করা হয়)
            // শুধুমাত্র সেই সাব-সেকশনগুলো দেখাবে যেগুলোর isVisible: true
            if (subGrid) {
                const relevantSubs = customSubs.filter(s => s.parent === cat.id && s.isVisible !== false);
                
                // আগের ডাইনামিক আইটেমগুলো ক্লিন করা
                subGrid.querySelectorAll('.dynamic-sub').forEach(el => el.remove());
                
                if (relevantSubs.length === 0 && subGrid.children.length === 0) {
                    subGrid.style.display = 'none';
                } else {
                    subGrid.style.display = 'grid';
                }

                relevantSubs.forEach(s => {
                    // স্মার্ট পেজ ম্যাপিং (অটোমেটিক গ্যালারি ডিটেকশন)
                    const pageMapping = {
                        'gadget': 'gadgets.html',
                        'electronics': 'electronics.html',
                        'fashion': 'fashion.html',
                        'cloth': 'fashion.html', 
                        'clothing': 'fashion.html',
                        'clothes': 'fashion.html',
                        'lifestyle': 'fashion.html',
                        'cosmetics': 'cosmetics.html',
                        'beauty': 'cosmetics.html', 
                        'personalcare': 'cosmetics.html',
                        'health': 'health.html',
                        'medical': 'health.html'
                    };
                    
                    const catIdLower = cat.id.toLowerCase();
                    let pageName = 'index.html';

                    // ১. সরাসরি ম্যাপিং চেক করা
                    if (pageMapping[catIdLower]) {
                        pageName = pageMapping[catIdLower];
                    } 
                    // ২. যদি আইডির ভেতরে কোনো কি-ওয়ার্ড থাকে (যেমন: 'gadget-items' থাকলে 'gadgets.html' এ যাবে)
                    else {
                        for (const key in pageMapping) {
                            if (catIdLower.includes(key)) {
                                pageName = pageMapping[key];
                                break;
                            }
                        }
                    }

                    const baseUrl = (pageName === 'index.html') 
                        ? `index.html?sub=${s.id}#${cat.id}-sec` 
                        : `${pageName}?sub=${s.id}`;

                    subGrid.innerHTML += `
                        <a href="${baseUrl}" class="sub-cat-item dynamic-sub">
                            <img src="${s.image}">
                            <span>${s.name}</span>
                        </a>
                    `;
                });
            }
        });
    }

    // Group products by category
    const productsByCategory = combinedProducts.reduce((acc, product) => {
        if (!acc[product.category]) {
            acc[product.category] = [];
        }
        acc[product.category].push(product);
        return acc;
    }, {});

    // Clear existing product cards from all containers
    document.querySelectorAll('.product-container').forEach(container => container.innerHTML = '');
    allProducts = []; // Reset for search

    // আলীয়াস ম্যাপিং: কাস্টম আইডি (যেমন: clothes) কে হার্ডকোডেড কন্টেইনার (fashion-list) এর সাথে কানেক্ট করা
    const categoryAliasMap = {
        'clothes': 'fashion',
        'clothing': 'fashion',
        'beauty': 'cosmetics',
        'clothes-and-beauty-collection': 'fashion',
        'clothes-and-beauty': 'fashion',
        'medical': 'health'
    };

    // Extract category from URL for specific category pages (e.g., 'gadgets.html' -> 'gadget')
    const currentPageCategory = window.location.pathname.split('/').pop().replace('.html', '');

    // সাব-ক্যাটাগরি ফিল্টারিং চেক (URL parameter: ?sub=...)
    const urlParams = new URLSearchParams(window.location.search);
    const subFilter = urlParams.get('sub');
    const pageTitle = document.querySelector('main h2');
    if (subFilter && pageTitle) pageTitle.innerText += ` - ${subFilter.toUpperCase()}`;

    for (const category in productsByCategory) {
        // Check if the category is hidden on the index page
        // Also handle the header dropdown links on index.html
        // This part needs to be outside the category loop if it's for the main dropdown,
        // but if it's specific to each category section, it can be here.
        // Let's put it after the loop for simplicity, or handle it in a separate function.
        
        let targetContainerId = `${category}-list`;
        let container = document.getElementById(targetContainerId);

        // কন্টেইনার না পাওয়া গেলে আলীয়াস চেক করা হচ্ছে (যেমন: clothes আইডি থাকলে fashion-list এ দেখাবে)
        if (!container && categoryAliasMap[category]) {
            targetContainerId = `${categoryAliasMap[category]}-list`;
            container = document.getElementById(targetContainerId);
        }

        if (container) {
            // নির্দিষ্ট ক্যাটাগরি পেজে থাকলে চেক করা হচ্ছে এটি সঠিক পেজ কি না
            if (!isIndexPage) {
                const path = window.location.pathname.toLowerCase();
                const catLower = category.toLowerCase();
                const alias = categoryAliasMap[catLower];
                
                const isMatch = path.includes(catLower) || (alias && path.includes(alias));
                
                if (!isMatch) continue;
            }

            // সাব-ক্যাটাগরি থাকলে ফিল্টার করা
            let filteredList = productsByCategory[category] || [];
            if (subFilter) filteredList = filteredList.filter(p => p.subCategory === subFilter);

            // হোমপেজ লজিক: সাব-ফিল্টার না থাকলে কন্টেইনার লুকিয়ে রাখা (সিস্টেম সেকশনের মতো)
            if (isIndexPage) {
                const isVisibleInSettings = categoryVisibility[category] !== false;
                container.style.display = (subFilter && filteredList.length > 0 && isVisibleInSettings) ? 'grid' : 'none';
                const heading = document.getElementById(`${category}-sec`);
                if (heading) heading.style.display = isVisibleInSettings ? 'block' : 'none';
            }

            filteredList.forEach((product, idx) => {
                const isOutOfStock = product.isOutOfStock === true;
                const productCard = document.createElement('div');
                productCard.classList.add('product-card');

                productCard.innerHTML = `
                    ${isOutOfStock ? '<div class="out-of-stock-badge">Stock Out</div>' : ''}
                    <img src="${product.image}" alt="${product.name}" style="${isOutOfStock ? 'filter: grayscale(1); opacity: 0.7;' : ''}">
                    <h4>${product.name}</h4>
                    <p>Price: ${product.price} BDT</p>
                    <button ${isOutOfStock ? 'disabled style="background: #95a5a6; cursor: not-allowed;"' : `onclick="addToCart('${product.name}', ${product.price}, '${product.image}')"`}>
                        ${isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                `;
                container.appendChild(productCard);
                allProducts.push({ element: productCard, name: product.name, price: product.price, image: product.image, category: product.category });
            });
        }
    }

    // Update header navigation links visibility (works on all pages)
    const navLinks = document.querySelectorAll('nav ul li a[href*="-sec"]');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        const hashPart = href.includes('#') ? href.split('#')[1] : '';
        const categoryId = hashPart.replace('-sec', ''); 
        
        if (categoryId && categoryVisibility[categoryId] === false) {
            link.parentElement.style.display = 'none'; // Hide the <li>
        } else {
            link.parentElement.style.display = 'block'; // Ensure it's visible if not hidden
        }
    });
}

// Function to scroll to the product section
function scrollToProducts() {
    const mainSection = document.querySelector('main');
    if (mainSection) {
        mainSection.scrollIntoView({ behavior: 'smooth' });
    }
}

/** 
 * সার্চ ফাংশন যা স্ক্রল করে প্রোডাক্ট সেকশনে নিয়ে যায়
 * @param {string} source - 'nav' অথবা 'hero'
 */
function executeSearch(source) {
    const heroInput = document.getElementById('search-input');
    const navInput = document.getElementById('nav-search-input');
    const galleryInput = document.getElementById('gallery-search-input');
    const term = (source === 'nav' ? (navInput ? navInput.value : '') : (source === 'gallery' ? (galleryInput ? galleryInput.value : '') : (heroInput ? heroInput.value : '')));

    filterProducts(term);

    // যদি সার্চ বক্সে কিছু লেখা থাকে তবেই স্ক্রল করবে
    if (term.trim() !== "") {
        scrollToProducts();
    }
}

// এন্টার কী প্রেস করলে সার্চ কার্যকর করার জন্য
function handleEnterKey(e, source) {
    if (e.key === 'Enter') {
        executeSearch(source);
    }
}

// Function to filter products based on search term
function filterProducts(term) {
    // Ensure elements exist before accessing their values
    const heroInput = document.getElementById('search-input'); 
    const navInput = document.getElementById('nav-search-input'); 
    const galleryInput = document.getElementById('gallery-search-input'); 

    const searchTerm = (typeof term === 'string' ? term :
                        (document.activeElement === navInput && navInput ? navInput.value : 
                         (document.activeElement === galleryInput && galleryInput ? galleryInput.value : 
                          (heroInput ? heroInput.value : '')))
                        ).toLowerCase();

    let foundAnyProduct = false;
    const hero = document.querySelector('.hero');
    const mainH2 = document.querySelector('main h2'); // গ্যালারি পেজের টাইটেল

    if (searchTerm !== '') {
        if (hero) hero.style.display = 'none';
        if (mainH2) mainH2.style.display = 'none';
    } else {
        if (hero) hero.style.display = 'flex';
        if (mainH2) mainH2.style.display = 'block';
    }

    // Iterate through all products that have been rendered and are tracked in allProducts
    allProducts.forEach(product => {
        // Check if the product name contains the search term
        if (product.name.toLowerCase().includes(searchTerm) && product.element) {
            product.element.style.display = 'block'; // Show the product card
            foundAnyProduct = true;
        } else {
            if (product.element) product.element.style.display = 'none'; // Hide the product card
        }
    });

    // Now, manage visibility of product containers and category headings
    const productContainers = document.querySelectorAll('.product-container');
    productContainers.forEach(container => {
        // Check if any product card inside this container is visible
        const visibleProductsInContainer = Array.from(container.children).some(card => card.style.display !== 'none' && card.classList.contains('product-card'));
        const seeMoreContainer = container.nextElementSibling; // Get the see-more-container

        if (searchTerm !== '') { // If there's a search term
            if (seeMoreContainer && seeMoreContainer.classList.contains('see-more-container')) {
                seeMoreContainer.style.display = 'none'; // Hide see-more button
            }
            container.style.display = visibleProductsInContainer ? 'grid' : 'none';
        } else {
            if (seeMoreContainer && seeMoreContainer.classList.contains('see-more-container')) {
                seeMoreContainer.style.display = 'block'; // Ensure see-more button is visible
            }
            
            const urlParams = new URLSearchParams(window.location.search);
            const subFilter = urlParams.get('sub');
            const isIndexPage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('Shop/') || window.location.pathname === '';
            
            container.style.display = (isIndexPage && !subFilter) ? 'none' : 'grid';
        }
    });

    // Also hide category headings if no products are visible under them
    const mainSections = document.querySelectorAll('main h3');
    mainSections.forEach(heading => {
        const categoryId = heading.id.replace('-sec', '');
        const container = document.getElementById(categoryId + '-list');
        const subGrid = heading.nextElementSibling;
        const visibility = JSON.parse(localStorage.getItem('categoryVisibility') || '{}');
        const isVisibleInSettings = visibility[categoryId] !== false;

        if (container) {
            const visibleProductsInContainer = Array.from(container.children).some(card => card.style.display !== 'none' && card.classList.contains('product-card'));
            
            if (searchTerm !== '') {
                // সার্চ করার সময়: শুধুমাত্র পণ্য দেখাবে, হেডিং এবং আইকন গ্রিড হাইড থাকবে
                heading.style.display = 'none';
                container.style.display = visibleProductsInContainer ? 'grid' : 'none';
                if (subGrid && subGrid.classList.contains('sub-cat-grid')) subGrid.style.display = 'none';
            } else {
                // সার্চ না থাকলে: সেটিংস অনুযায়ী হেডিং এবং আইকন দেখাবে।
                heading.style.display = isVisibleInSettings ? 'block' : 'none';
                if (subGrid && subGrid.classList.contains('sub-cat-grid')) subGrid.style.display = isVisibleInSettings ? 'grid' : 'none';
                
                // কন্টেইনার শুধুমাত্র সাব-ফিল্টার থাকলে অথবা ক্যাটাগরি পেজে দেখাবে
                const urlParams = new URLSearchParams(window.location.search);
                const subFilter = urlParams.get('sub');
                const isIndexPage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('Shop/') || window.location.pathname === '';
                container.style.display = (isIndexPage && !subFilter) ? 'none' : (isVisibleInSettings ? 'grid' : 'none');
            }
        }
    });

    // Handle "No products found" message
    const noResultsMessage = document.getElementById('no-results-message');
    if (!foundAnyProduct && searchTerm.trim() !== '') {
        if (!noResultsMessage) {
            const messageDiv = document.createElement('div');
            messageDiv.id = 'no-results-message';
            messageDiv.style.textAlign = 'center';
            messageDiv.style.marginTop = '30px';
            messageDiv.style.fontSize = '1.2em';
            messageDiv.style.color = '#e74c3c';
            messageDiv.style.fontWeight = 'bold';
            messageDiv.innerText = `No products found matching "${searchTerm}".`;
            document.querySelector('main').insertBefore(messageDiv, document.querySelector('main h3')); // Insert before the first h3
        } else {
            noResultsMessage.style.display = 'block';
        }
    } else {
        if (noResultsMessage) {
            noResultsMessage.style.display = 'none';
        }
    }
}

function loadMessengerLink() {
    const link = localStorage.getItem('messengerLink');
    const el = document.getElementById('messenger-link');
    if (link && el) el.href = link;
}

// Event Listeners for Search
document.addEventListener('DOMContentLoaded', () => {
    initializeCategoryVisibility(); // Initialize visibility settings
    renderProductGalleries(); // Now handles both loading and rendering
    updateCartUI(); // Ensure cart count is correct on load
    loadHeroSliderImages(); // হিরো স্লাইডার লোড করার জন্য
    loadMessengerLink();

    const searchInput = document.getElementById('search-input');
    const navSearchInput = document.getElementById('nav-search-input');
    const gallerySearchInput = document.getElementById('gallery-search-input');
    const searchButton = document.getElementById('search-button');
    const miniSearch = document.getElementById('nav-mini-search');
    
    // মেনু বারের জন্য স্ক্রল লিসেনার
    const updateNavSearchVisibility = () => {
        if (miniSearch) {
            // Show if scrolled down OR if the nav search input is focused/has text
            if (window.scrollY > 400 || (navSearchInput && (document.activeElement === navSearchInput || navSearchInput.value.trim() !== ""))) {
                miniSearch.classList.add('visible');
            } else {
                miniSearch.classList.remove('visible');
            }
        }
    };

    window.addEventListener('scroll', updateNavSearchVisibility);

    // Hero search event listeners
    if (searchInput) { // Check if hero search input exists
        searchInput.addEventListener('input', () => filterProducts(searchInput.value)); // Pass current value
        searchInput.addEventListener('keypress', (e) => handleEnterKey(e, 'hero'));
    }
    if (searchButton) { // Check if hero search button exists
        searchButton.addEventListener('click', () => executeSearch('hero'));
    }

    // Nav search event listeners
    if (navSearchInput) { // Check if nav search input exists
        navSearchInput.addEventListener('input', () => filterProducts(navSearchInput.value)); // Pass current value
        navSearchInput.addEventListener('keypress', (e) => handleEnterKey(e, 'nav'));
        navSearchInput.addEventListener('focus', updateNavSearchVisibility); // Keep visible if focused
        navSearchInput.addEventListener('blur', updateNavSearchVisibility); // Hide if blurred and scrolled up
    }

    // Gallery search input listener
    if (gallerySearchInput) {
        gallerySearchInput.addEventListener('input', () => filterProducts(gallerySearchInput.value));
        gallerySearchInput.addEventListener('keypress', (e) => handleEnterKey(e, 'gallery'));
    }
});