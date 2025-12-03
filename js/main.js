// ===== BURGER MENU =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('.header-list');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// ===== HERO IMAGE SLIDER =====
const heroImages = [
    "https://avatars.mds.yandex.net/i?id=6c278741f50a2ab1f093716bf09cf3c95500c187-5869156-images-thumbs&n=13",
    "https://avatars.mds.yandex.net/i?id=7e840ec19ac0348fd720bc1705948ca197150c5f-8350745-images-thumbs&n=13",
    "https://avatars.mds.yandex.net/i?id=bc6a5d2c97d1dd4b7c5e8fd4f05af2003074163c-5331218-images-thumbs&n=13"
];

let current = 0;
const heroImg = document.getElementById("hero-img");

setInterval(() => {
    current++;
    if(current >= heroImages.length) current = 0;
    heroImg.src = heroImages[current];
}, 3000);

// ===== PRODUCTS DATA =====
const products = [
    { img: "./images/image 1.svg", name: "Barberton Daisy", price: "$119.00" },
    { img: "./images/image 100.svg", name: "Angel Wing Begonia", price: "$169.00" },
    { img: "./images/image 2.png", name: "African Violet", price: "$199.00", oldPrice:"$229.00", sale:"13% OFF" },
    { img: "./images/01 3.svg", name: "Beach Spider Lily", price: "$129.00" },
    { img: "./images/image 7.png", name: "Blushing Bromeliad", price: "$139.00" },
    { img: "./images/image 8.svg", name: "Aluminum Plant", price: "$179.00" },
    { img: "./images/image 9 (2).png", name: "Bird's Nest Fern", price: "$99.00" },
    { img: "./images/image 9.svg", name: "Broadleaf Lady Palm", price: "$59.00" },
    { img: "./images/image 10 (1).png", name: "Chinese Evergreen", price: "$39.00" }
];

const shopProducts = document.getElementById("shop-products");
const shopTabs = document.querySelectorAll(".shop-tab");

function showProducts(list) {
    shopProducts.innerHTML = "";
    list.forEach(p => {
        shopProducts.innerHTML += `
            <div class="shop-item" data-aos="zoom-in">
                <div class="shop-media"><img src="${p.img}" alt="${p.name}"></div>
                <h3 class="shop-name">${p.name}</h3>
                <p class="shop-price">
                    ${p.price} ${p.oldPrice ? `<span class="oldPrice">${p.oldPrice}</span>` : ""}
                    ${p.sale ? `<span class="badge-discount">${p.sale}</span>` : ""}
                </p>
            </div>
        `;
    });
}

showProducts(products);

// ===== SHOP TABS SWITCH =====
shopTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        shopTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        const cat = tab.dataset.cat;

        if (cat === "all") showProducts(products);
        if (cat === "new") showProducts(products.slice(0,3));
        if (cat === "sale") showProducts(products.slice(3));
    });
});

// ===== CATEGORIES DATA =====
const categories = [
    { title: "Indoor Plants", image: "https://images.unsplash.com/photo-plant1.jpg" },
    { title: "Outdoor Plants", image: "https://images.unsplash.com/photo-plant2.jpg" },
    { title: "Plant Pots", image: "https://images.unsplash.com/photo-plant3.jpg" },
    { title: "Gardening Tools", image: "https://images.unsplash.com/photo-plant4.jpg" }
];

const categoriesContainer = document.querySelector(".categories-container");

function renderCategories() {
    categoriesContainer.innerHTML = "";

    categories.forEach(cat => {
        const categoryHTML = `
            <div class="category-item" data-aos="fade-up">
                <img src="${cat.image}" alt="${cat.title}">
                <h3>${cat.title}</h3>
            </div>
        `;
        categoriesContainer.innerHTML += categoryHTML;
    });
}

renderCategories();

// ===== INIT AOS =====
AOS.init({duration: 800, once:true, easing:'ease-in-out'});


// -------------------shop-------------------------



document.addEventListener("DOMContentLoaded", () => {
    const minusBtn = document.querySelector(".minus");
    const plusBtn = document.querySelector(".plus");
    const counterNum = document.querySelector(".counter-number");

    let count = 1;

    plusBtn.addEventListener("click", () => {
        count++;
        counterNum.textContent = count;
    });

    minusBtn.addEventListener("click", () => {
        if (count > 1) {
            count--;
            counterNum.textContent = count;
        }
    });
});
const tabLinks = document.querySelectorAll(".section-item-name");
const contents = document.querySelectorAll(".tab-content");

tabLinks.forEach(link => {
    link.addEventListener("click", () => {

        tabLinks.forEach(l => l.classList.remove("active"));
        contents.forEach(c => c.classList.remove("active"));

        link.classList.add("active");

        let tab = link.dataset.tab;
        document.getElementById(tab).classList.add("active");
    });
});