// ------------------------------------
// DEMONSTRATION PRODUCT DATABASE
// ------------------------------------

const products = [

    {
        id: 1,
        name: "Royal Heritage Saree",
        category: "Sarees",
        price: 1499,
        tag: "FEATURED",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 2,
        name: "Elegant Ethnic Kurti",
        category: "Kurtis",
        price: 899,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1583391733958-6c78276477e3?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 3,
        name: "Modern Occasion Dress",
        category: "Dresses",
        price: 1299,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 4,
        name: "Traditional Jewellery Set",
        category: "Jewellery",
        price: 699,
        tag: "FEATURED",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 5,
        name: "Classic Indian Kurti",
        category: "Kurtis",
        price: 799,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1583391733981-849840e7f1d4?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 6,
        name: "Designer Saree",
        category: "Sarees",
        price: 2499,
        tag: "EXCLUSIVE",
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 7,
        name: "Floral Summer Dress",
        category: "Dresses",
        price: 1099,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=85"
    },

    {
        id: 8,
        name: "Elegant Gold Accessories",
        category: "Jewellery",
        price: 999,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=85"
    }

];


// ------------------------------------
// DOM ELEMENTS
// ------------------------------------

const productGrid = document.getElementById("productGrid");

const searchInput = document.getElementById("searchInput");

const modal = document.getElementById("productModal");


// ------------------------------------
// IMAGE FALLBACK
// ------------------------------------

function imageFallback(image) {

    image.onerror = null;

    image.src =
        "https://placehold.co/600x800/f1e9df/713b45?text=Vani+Collection";

}


// ------------------------------------
// DISPLAY PRODUCTS
// ------------------------------------

function displayProducts(list = products) {

    productGrid.innerHTML = "";

    if (list.length === 0) {

        productGrid.innerHTML = `
            <div class="no-products">
                <h3>No products found.</h3>
                <p>Try searching for another collection.</p>
            </div>
        `;

        return;
    }


    list.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="imageFallback(this)"
                >

                <span class="product-tag">
                    ${product.tag}
                </span>

            </div>

            <div class="product-info">

                <p>${product.category.toUpperCase()}</p>

                <h3>${product.name}</h3>

                <div class="product-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </div>

            </div>

        `;

        card.addEventListener("click", () => {
            openModal(product.id);
        });

        productGrid.appendChild(card);

    });

}


// ------------------------------------
// FILTER PRODUCTS
// ------------------------------------

function filterProducts(category, button) {

    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(btn => {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    searchInput.value = "";

    let filteredProducts;

    if (category === "All") {

        filteredProducts = products;

    } else {

        filteredProducts = products.filter(product => {
            return product.category === category;
        });

    }

    displayProducts(filteredProducts);

}


// ------------------------------------
// SELECT CATEGORY FROM COLLECTION
// ------------------------------------

function selectCategory(category) {

    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(button => {

        if (button.textContent.trim() === category) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }

    });

    searchInput.value = "";

    const filteredProducts = products.filter(product => {
        return product.category === category;
    });

    displayProducts(filteredProducts);

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

}


// ------------------------------------
// SEARCH PRODUCTS
// ------------------------------------

function searchProducts() {

    const searchValue = searchInput.value
        .toLowerCase()
        .trim();

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.remove("active");
    });

    const filteredProducts = products.filter(product => {

        return (
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue)
        );

    });

    displayProducts(filteredProducts);

}


// ------------------------------------
// SEARCH EVENT
// ------------------------------------

searchInput.addEventListener("input", searchProducts);


// ------------------------------------
// OPEN PRODUCT MODAL
// ------------------------------------

function openModal(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    document.getElementById("modalImage").src = product.image;

    document.getElementById("modalName").textContent = product.name;

    document.getElementById("modalCategory").textContent =
        product.category.toUpperCase();

    document.getElementById("modalPrice").textContent =
        "₹" + product.price.toLocaleString("en-IN");

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

}


// ------------------------------------
// CLOSE MODAL
// ------------------------------------

function closeModal() {

    modal.classList.remove("show");

    document.body.style.overflow = "";

}


// Close when clicking outside modal

modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        closeModal();
    }

});


// Close with Escape key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }

});


// ------------------------------------
// MOBILE NAVIGATION
// ------------------------------------

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");


function toggleMenu() {

    navLinks.classList.toggle("show");

}


menuBtn.addEventListener("click", toggleMenu);


// Close mobile menu after clicking a link

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });

});


// ------------------------------------
// DEMO CONTACT BUTTON
// ------------------------------------

function contactDemo() {

    alert(
        "This is a demonstration website. Official contact details will be added after approval from Vani Women's World."
    );

}


// ------------------------------------
// INITIALIZE WEBSITE
// ------------------------------------

displayProducts();
