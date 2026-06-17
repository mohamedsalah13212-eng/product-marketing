/* =========================================
   RUN AFTER PAGE LOAD
========================================= */
function showToast(message) {
    const toast = document.createElement("div");
    toast.textContent = message;
    toast.classList.add("toast");

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    },100);

    setTimeout(() => {
        toast.remove();
    }, 2000);
}

document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       CART SYSTEM (LOCAL STORAGE)
    ========================================= */

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function updateCartCount() {
        const cartCount = document.getElementById("cart-count");

        if (cartCount) {
            if (cart.length > 0) {
                cartCount.style.display = "inline-block";
                cartCount.textContent = cart.length;
                cartCount.classList.add("bounce");

                setTimeout(() => {
                    cartCount.classList.remove("bounce");
                }, 300);
            } else {
                cartCount.style.display = "none";
            }
        }
    }

    updateCartCount();


    /* =========================================
       ADD TO CART BUTTONS
    ========================================= */

    document.addEventListener("click", function (e) {
        if (e.target.classList.contains("add-to-cart")) {

            const name = e.target.getAttribute("data-name");
            const price = parseFloat(e.target.getAttribute("data-price"));

            cart.push({ name, price });
            
            localStorage.setItem("cart", JSON.stringify(cart));

            updateCartCount();

            showToast("Added to cart ✅");
        }
    });


    /* =========================================
       CART PAGE DISPLAY (cart.html)
    ========================================= */

    const cartContainer = document.getElementById("cart-items");

    if (cartContainer) {

        let total = 0;
        cartContainer.innerHTML = "";

        cart.forEach((item, index) => {

            total += item.price;

            const div = document.createElement("div");
            div.classList.add("cart-item");

            div.innerHTML = `
                <span>${item.name}</span>
                <span>$${item.price}</span>
                <button class="remove-btn" data-index="${index}">Remove</button>
            `;

            cartContainer.appendChild(div);
        });

        const totalDiv = document.createElement("div");
        totalDiv.innerHTML = `<h3>Total: $${total}</h3>`;
        cartContainer.appendChild(totalDiv);

        // Remove item
        document.querySelectorAll(".remove-btn").forEach(button => {
            button.addEventListener("click", function () {
                const index = parseInt(this.getAttribute("data-index"));
                cart.splice(index, 1);
                localStorage.setItem("cart", JSON.stringify(cart));
                location.reload();
            });
        });
    }


    /* =========================================
       CLEAR CART BUTTON
    ========================================= */

    const clearBtn = document.getElementById("clear-cart");

    if (clearBtn) {
        clearBtn.addEventListener("click", function () {
            localStorage.removeItem("cart");
            location.reload();
        });
    }


    /* =========================================
       CHECKOUT PAGE (checkout.html)
    ========================================= */

    const checkoutContainer = document.getElementById("checkout-items");

    if (checkoutContainer) {

        let total = 0;

        cart.forEach(item => {
            total += item.price;

            const div = document.createElement("div");
            div.innerHTML = `<p>${item.name}: $${item.price}</p>`;
            checkoutContainer.appendChild(div);
        });

        const totalText = document.getElementById("checkout-total");
        if (totalText) {
            totalText.textContent = "Total: $" + total;
        }
    }

});


/* =========================================
   HERO FEATURED PRODUCTS (index.html)
========================================= */

if (typeof products !== "undefined") {

    const featuredContainer = document.getElementById("featured-container");

    if (featuredContainer) {

        products.slice(0, 3).forEach(product => {

            const div = document.createElement("div");
            div.classList.add("product-card");

            div.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description || ""}</p>
                <p>Price: $${product.price}</p>
                <button class="add-to-cart"
                    data-name="${product.name}"
                    data-price="${product.price}">
                    Add to Cart
                </button>
            `;

            featuredContainer.appendChild(div);
        });
    }
}


/* =========================================
   PRODUCTS PAGE FILTERING (products.html)
========================================= */

if (typeof products !== "undefined") {

    const container = document.querySelector(".products-container");

    if (container) {

        const urlParams = new URLSearchParams(window.location.search);
        const selectedCategory = urlParams.get("category");

        let filteredProducts = products;

        if (selectedCategory) {
            filteredProducts = products.filter(
                product => product.category === selectedCategory
            );
        }

        container.innerHTML = "";

        filteredProducts.forEach(product => {

            container.innerHTML += `
                <div class="product" onclick="goToDetails(${product.id})">
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p>${product.description || ""}</p>
                    <p class="price">$${product.price}</p>
                    <button class="add-to-cart"
                        data-name="${product.name}"
                        data-price="${product.price}">
                        Add to Cart
                    </button>
                </div>
            `;
        });
    }
}


/* =========================================
   HEADER SHRINK ON SCROLL
========================================= */

window.addEventListener("scroll", function () {

    const header = document.querySelector(".header");

    if (!header) return;

    if (window.scrollY > 80) {
        header.classList.add("shrink");
    } else {
        header.classList.remove("shrink");
    }
});


window.addEventListener("scroll", function () {
    let reveals = 
    document.querySelectorAll(".reveal");
    reveals.forEach((el) => {
        let windowHeight = window.innerHeight;
        let elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight -100) {
            el.classList.add("active");
        }
    });
});


const darkBtn = document.getElementById("darkToggle");

if (darkBtn) {
    darkBtn.addEventListener("click", function ()  {
    document.body.classList.toggle("dark-mode");

    });
}


 function goToDetails(id) {
      window.location.href = `product-details.html?id=${id}`;
 }



  /*  =======================================
       PRODUCT DETAILS PAGE
    ======================================= */

   const detailsContainer = document.getElementById("product-details");

   if (detailsContainer && typeof products !== "undefined") {
      
       const urlParams = new URLSearchParams(window.location.search);
       const productId = parseInt(urlParams.get("id"));

       const product = products.find(p => p.id == productId); 

       if (product) {
           
           detailsContainer.innerHTML =`
               <div class= "details-card">
                   <img src="${product.image}" alt="${product.name}"
                    <div class="details-info">
                        <h2>${product.name}</h2>
                        <p>${product.description}</p>
                        
                        <h3>$${product.price}</h3>
                        <button class="add-to-cart"
                            data-name="${product.name}"
                            data-price="${product.price}">
                            Add to Cart
                            </button>
                    </div>
                </div>
            `;
       }
   }


   const relatedContainer = document.getElementById("related-products");

   if (relatedContainer && product){

       const related = products.filter(p => p.category === product.category && p.id !== product.id);

       related.slice(0,4).forEach(p => {

           relatedContainer.innerHTML += `
               <div class="product" onclick ="goToDetails(${p.id})">
                   <img src="${p.image}" alt="${p.name}">
                   <h3>${p.name}</h3>
                   <p>${p.price}</p>
                   <button class="add-to-cart"
                       data-name="${p.name}"
                       data-price="${p.price}">
                       Add to Cart
                       </button>
                       </div>
                       `;
       });
   }


   const resultsBox = document.getElementById("searchResults");

   if (searchInput && resultsBox){

           searchInput.addEventListener("input", function () {

          const value = searchInput.value.toLowerCase();

    if (typeof products === "undefined") return;

    if (!value) {
        resultsBox.style.display = "none";
        return;
    }

    const filtered = products.filter(product => {
        const name = product.name.toLowerCase();

        return (
            name.includes(value) ||
            similarity(value, name) > 0.4
        );
    });

    resultsBox.innerHTML = "";

    filtered.slice(0, 5).forEach(product => {

        resultsBox.innerHTML += `
            <div class="search-item"
             onclick="goToDetails(${product.id})">
             <img src="${product.image}">
             <span>${product.name}</span>
            </div>
        `;

    });

    resultsBox.style.display = "block";

        });
   }
   
   function similarity(a,b){
       a=a.toLowerCase();
       b=b.toLowerCase();
       let matches = 0;
       for (let i=0; i<Math.min(a.length,b.length); i++){
           if (a[i] === b[i]){
            matches++;
           }
       }
       return matches / Math.max(a.length,b.length);
   }


   document.addEventListener("click", function (e){
         if (!e.target.closest(".search-box")){
            const resultsBox = document.getElementById("searchResults");
            if (resultsBox){
                resultsBox.style.display = "none";
            }
         }
   });