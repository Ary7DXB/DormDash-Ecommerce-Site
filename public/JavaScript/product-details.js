$(document).ready(function () {
    const allProducts = [
        {
            id: 1,
            name: "Irmanas Spiral Notebook",
            description: "3 Pack Small Notebook 4.3x 5.7, Mini Ruled Lined Journal, 480 Pages, Cute College School Supplies Notebooks for Work, Aesthetic Gift Office Supplies for Teens",
            category: "stationery",
            price: 15.0,
            rating: 4.3,
            delivery_time: "2-3 days",
            images: [
                "https://m.media-amazon.com/images/I/61m5H1fYccL.jpg",
                "https://m.media-amazon.com/images/I/61On1bHJZ3L._SL1500_.jpg",
                "https://m.media-amazon.com/images/I/61CgTNAISGL._SY466_.jpg",
            ],
        },
        {
            id: 2,
            name: "Uniball: Pen Set (6pc)",
            description: "Uni Ball's world-renowned Pin fineliner perfect for high precisiom with their huge range of nibs the Uni pin range is ideal for artists illustrators and designers of all ability levels",
            category: "stationery",
            price: 5.0,
            rating: 4.0,
            delivery_time: "1-2 days",
            images: [
                "https://www.bayzon.com/images/productimages/1618708726Uniball_Uni_Pin_Fine_Liner_Drawing_Pen_Set_Black_.jpg",
                "https://m.media-amazon.com/images/I/51b1olWrKCL._AC_SL1500_.jpg",
                "https://m.media-amazon.com/images/I/81jhnzu10sL._AC_SL1500_.jpg",
            ],
        },
        
        {
            id: 3,
            name: "MacBook Pro 14-inch",
            description: " (14-inch, Apple M3 Pro chip with 11‑core CPU and 14‑core GPU, 18GB Unified Memory, 512GB) - Space Black; English",
            category: "gadgets",
            price: 8999.0,
            rating: 4.8,
            delivery_time: "3-5 days",
            image_url: "https://iphone-dubai.com/image/cache/catalog/Macbook/MacBook%20Pro%20(2021)%20With%2014-Inch%20dubai,%20uae,%20price-1000x1000.jpg",
            images: [
                "https://iphone-dubai.com/image/cache/catalog/Macbook/MacBook%20Pro%20(2021)%20With%2014-Inch%20dubai,%20uae,%20price-1000x1000.jpg",
                "https://m.media-amazon.com/images/I/61AJnT8HmdL._AC_SL1500_.jpg",
                "https://m.media-amazon.com/images/I/81yWEicPOGL._AC_SL1500_.jpg"
            ]
        },
        {
            id: 4,
            name: "Samsung Galaxy Tab S7",
            description: " Galaxy Tab S7, 256GB WiFi, Navy (French Version) - Black",
            category: "gadgets",
            price: 2499.0,
            rating: 4.6,
            delivery_time: "2-4 days",
            image_url: "https://m.media-amazon.com/images/I/51C26Rdpx7L.jpg",
            images: [
                "https://m.media-amazon.com/images/I/51C26Rdpx7L.jpg",
                "https://m.media-amazon.com/images/I/41qo-nQeIUL._AC_.jpg",
                "https://m.media-amazon.com/images/I/31wb4D2RjiL._AC_.jpg"
            ]
        },
        {
            id: 5,
            name: "Post-it Sticky Notes",
            description: " Post-it Notes Neon Colors 654-5PK3 x 3 in (76 x 76 mm), 5 pads/pack | Assorted Colors | Sticky Notes",
            category: "stationery",
            price: 6.0,
            rating: 4.6,
            delivery_time: "1-2 days",
            image_url: "https://m.media-amazon.com/images/I/71YTyOk6lpL._AC_UF894,1000_QL80_.jpg",
            images: [
                "https://m.media-amazon.com/images/I/71YTyOk6lpL._AC_UF894,1000_QL80_.jpg",
                "https://m.media-amazon.com/images/I/71stEaC2HWL._AC_SL1500_.jpg",
                "https://m.media-amazon.com/images/I/81Z6fvfzT-L._AC_SL1500_.jpg"
            ]
        },
        {
            id: 7,
            name: "AirPods Pro 2",
            description: " Spatial audio with dynamic head tracking places sound all around you, adaptive EQ automatically tunes music to your ears",
            category: "gadgets",
            price: 950.0,
            rating: 4.3,
            delivery_time: "3-5 days",
            image_url: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airpods-pro-2-hero-select-202409_FV1_FMT_WHH?wid=752&hei=636&fmt=jpeg&qlt=90&.v=1725492498882",
            images: [
                "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airpods-pro-2-hero-select-202409_FV1_FMT_WHH?wid=752&hei=636&fmt=jpeg&qlt=90&.v=1725492498882",
                "https://m.media-amazon.com/images/I/81P3thnKLaL._AC_SL1500_.jpg",
                "https://m.media-amazon.com/images/I/61TGDEFPgYL._AC_SL1500_.jpg"
            ]
        },
        {
            id: 8,
            name: "Principle of Beautiful Web Design Textbook",
            description: " The Principles of Beautiful Web Design is the ideal book for people who can build websites, but are seeking the skills and knowledge to visually enhance their sites. ",
            category: "books",
            price: 220.0,
            rating: 4.8,
            delivery_time: "4-6 days",
            image_url: "https://assets.justinmind.com/wp-content/uploads/2021/09/web-design-jason-beaird-book.png",
            images: [
                "https://assets.justinmind.com/wp-content/uploads/2021/09/web-design-jason-beaird-book.png",
                "https://m.media-amazon.com/images/I/81Wi9tiUVEL._SL1360_.jpg",
                "https://m.media-amazon.com/images/I/31t2F+3JmuL.jpg"
            ]
        },
        {
            id: 9,
            name: "Kores Highlighter Pens",
            description: "  Kores High Liner are high-quality highlighters in 5trendy pastel colours, with chisel tip and a unique slim and pen shaped design, that deliver users great results at school, work, university and home",
            category: "stationery",
            price: 15.0,
            rating: 4.3,
            delivery_time: "2-3 days",
            image_url: "https://shop.ourstore.in/wp-content/uploads/2022/11/ourstore-2022-11-04T061305.626.png",
            images: [
                "https://shop.ourstore.in/wp-content/uploads/2022/11/ourstore-2022-11-04T061305.626.png",
                "https://m.media-amazon.com/images/I/41PaS7azh5L.jpg",
                "https://m.media-amazon.com/images/I/61rFvCgMYEL._AC_SL1200_.jpg"
            ]
        }
    ];

    $(document).ready(function () {
        const allProducts = [
            {
                id: 1,
                name: "Irmanas Spiral Notebook",
                description: "3 Pack Small Notebook 4.3x 5.7, Mini Ruled Lined Journal, 480 Pages, Cute College School Supplies Notebooks for Work, Aesthetic Gift Office Supplies for Teens",
                category: "stationery",
                price: 15.0,
                rating: 4.3,
                delivery_time: "2-3 days",
                images: [
                    "https://m.media-amazon.com/images/I/61m5H1fYccL.jpg",
                    "https://m.media-amazon.com/images/I/61On1bHJZ3L._SL1500_.jpg",
                    "https://m.media-amazon.com/images/I/61CgTNAISGL._SY466_.jpg",
                ],
            },
            {
                id: 2,
                name: "Uniball: Pen Set (6pc)",
                description: "Uni Ball's world-renowned Pin fineliner perfect for high precisiom with their huge range of nibs the Uni pin range is ideal for artists illustrators and designers of all ability levels",
                category: "stationery",
                price: 5.0,
                rating: 4.0,
                delivery_time: "1-2 days",
                images: [
                    "https://www.bayzon.com/images/productimages/1618708726Uniball_Uni_Pin_Fine_Liner_Drawing_Pen_Set_Black_.jpg",
                    "https://m.media-amazon.com/images/I/51b1olWrKCL._AC_SL1500_.jpg",
                    "https://m.media-amazon.com/images/I/81jhnzu10sL._AC_SL1500_.jpg",
                ],
            },
            
            {
                id: 3,
                name: "MacBook Pro 14-inch",
                description: " (14-inch, Apple M3 Pro chip with 11‑core CPU and 14‑core GPU, 18GB Unified Memory, 512GB) - Space Black; English",
                category: "gadgets",
                price: 8999.0,
                rating: 4.8,
                delivery_time: "3-5 days",
                image_url: "https://iphone-dubai.com/image/cache/catalog/Macbook/MacBook%20Pro%20(2021)%20With%2014-Inch%20dubai,%20uae,%20price-1000x1000.jpg",
                images: [
                    "https://iphone-dubai.com/image/cache/catalog/Macbook/MacBook%20Pro%20(2021)%20With%2014-Inch%20dubai,%20uae,%20price-1000x1000.jpg",
                    "https://m.media-amazon.com/images/I/61AJnT8HmdL._AC_SL1500_.jpg",
                    "https://m.media-amazon.com/images/I/81yWEicPOGL._AC_SL1500_.jpg"
                ]
            },
            {
                id: 4,
                name: "Samsung Galaxy Tab S7",
                description: " Galaxy Tab S7, 256GB WiFi, Navy (French Version) - Black",
                category: "gadgets",
                price: 2499.0,
                rating: 4.6,
                delivery_time: "2-4 days",
                image_url: "https://m.media-amazon.com/images/I/51C26Rdpx7L.jpg",
                images: [
                    "https://m.media-amazon.com/images/I/51C26Rdpx7L.jpg",
                    "https://m.media-amazon.com/images/I/41qo-nQeIUL._AC_.jpg",
                    "https://m.media-amazon.com/images/I/31wb4D2RjiL._AC_.jpg"
                ]
            },
            {
                id: 5,
                name: "Post-it Sticky Notes",
                description: " Post-it Notes Neon Colors 654-5PK3 x 3 in (76 x 76 mm), 5 pads/pack | Assorted Colors | Sticky Notes",
                category: "stationery",
                price: 6.0,
                rating: 4.6,
                delivery_time: "1-2 days",
                image_url: "https://m.media-amazon.com/images/I/71YTyOk6lpL._AC_UF894,1000_QL80_.jpg",
                images: [
                    "https://m.media-amazon.com/images/I/71YTyOk6lpL._AC_UF894,1000_QL80_.jpg",
                    "https://m.media-amazon.com/images/I/71stEaC2HWL._AC_SL1500_.jpg",
                    "https://m.media-amazon.com/images/I/81Z6fvfzT-L._AC_SL1500_.jpg"
                ]
            },
            {
                id: 7,
                name: "AirPods Pro 2",
                description: " Spatial audio with dynamic head tracking places sound all around you, adaptive EQ automatically tunes music to your ears",
                category: "gadgets",
                price: 950.0,
                rating: 4.3,
                delivery_time: "3-5 days",
                image_url: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airpods-pro-2-hero-select-202409_FV1_FMT_WHH?wid=752&hei=636&fmt=jpeg&qlt=90&.v=1725492498882",
                images: [
                    "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airpods-pro-2-hero-select-202409_FV1_FMT_WHH?wid=752&hei=636&fmt=jpeg&qlt=90&.v=1725492498882",
                    "https://m.media-amazon.com/images/I/81P3thnKLaL._AC_SL1500_.jpg",
                    "https://m.media-amazon.com/images/I/61TGDEFPgYL._AC_SL1500_.jpg"
                ]
            },
            {
                id: 8,
                name: "Principle of Beautiful Web Design Textbook",
                description: " The Principles of Beautiful Web Design is the ideal book for people who can build websites, but are seeking the skills and knowledge to visually enhance their sites. ",
                category: "books",
                price: 220.0,
                rating: 4.8,
                delivery_time: "4-6 days",
                image_url: "https://assets.justinmind.com/wp-content/uploads/2021/09/web-design-jason-beaird-book.png",
                images: [
                    "https://assets.justinmind.com/wp-content/uploads/2021/09/web-design-jason-beaird-book.png",
                    "https://m.media-amazon.com/images/I/81Wi9tiUVEL._SL1360_.jpg",
                    "https://m.media-amazon.com/images/I/31t2F+3JmuL.jpg"
                ]
            },
            {
                id: 9,
                name: "Kores Highlighter Pens",
                description: "  Kores High Liner are high-quality highlighters in 5trendy pastel colours, with chisel tip and a unique slim and pen shaped design, that deliver users great results at school, work, university and home",
                category: "stationery",
                price: 15.0,
                rating: 4.3,
                delivery_time: "2-3 days",
                image_url: "https://shop.ourstore.in/wp-content/uploads/2022/11/ourstore-2022-11-04T061305.626.png",
                images: [
                    "https://shop.ourstore.in/wp-content/uploads/2022/11/ourstore-2022-11-04T061305.626.png",
                    "https://m.media-amazon.com/images/I/41PaS7azh5L.jpg",
                    "https://m.media-amazon.com/images/I/61rFvCgMYEL._AC_SL1200_.jpg"
                ]
            }
        ];
    
          // Retrieve the product ID from the query string
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get("id"), 10);

    // Fetch the product by ID
    const product = allProducts.find((p) => p.id === productId);

    if (product) {
        // Update product-page content dynamically
        $("main.product-page").html(`
            <div class="product-container">
                <div class="product-images">
                    <img id="product-image" src="${product.images[0]}" alt="Product Image" class="main-image">
                    <div class="image-thumbnails" id="image-thumbnails">
                        ${product.images
                            .map(
                                (image, index) => `
                                <img src="${image}" alt="Thumbnail ${index + 1}" class="thumbnail" data-index="${index}">
                            `
                            )
                            .join("")}
                    </div>
                </div>
                <div class="product-info">
                    <h1>${product.name}</h1>
                    <p>${product.description}</p>
                    <p><strong>Price:</strong> AED ${product.price}</p>
                    <p><strong>Rating:</strong> ${product.rating}⭐</p>
                    <p><strong>Estimated Delivery:</strong> ${product.delivery_time}</p>
                    <button id="add-to-cart" class="btn primary-btn">Add to Cart</button>
                </div>
            </div>
            <section class="related-products">
                <h2>You may also like</h2>
                <div class="related-products-container" id="related-products-container">
                    <!-- Related products will be dynamically added here -->
                </div>
            </section>
        `);

        $(document).ready(function () {
            // Initialize the cart and update on page load
            updateCart();
            updateCartCount();
        
            // Add functionality to Reset Cart Button
            $("#reset-cart-btn").on("click", function () {
                resetCart();
            });
        
            // Function to update the cart items in the table
            function updateCart() {
                const cart = JSON.parse(localStorage.getItem("cart")) || [];
                const cartItemsContainer = $(".cart-table tbody");
                cartItemsContainer.empty();
        
                if (cart.length === 0) {
                    cartItemsContainer.html('<tr><td colspan="5">Your cart is empty.</td></tr>');
                    updateCartSummary(0);
                    return;
                }
        
                let subtotal = 0;
                cart.forEach((item) => {
                    const itemTotal = item.price * item.quantity;
                    subtotal += itemTotal;
        
                    const row = `
                        <tr>
                            <td>
                                <div class="cart-item-info">
                                    <img class="cart-item-image" src="${item.image}" alt="${item.name}">
                                    <p>${item.name}</p>
                                </div>
                            </td>
                            <td>AED ${item.price.toFixed(2)}</td>
                            <td>
                                <input type="number" value="${item.quantity}" min="1" data-id="${item.id}" class="quantity-input">
                            </td>
                            <td>AED ${itemTotal.toFixed(2)}</td>
                            <td>
                                <button class="remove-item-btn" data-id="${item.id}">&times;</button>
                            </td>
                        </tr>
                    `;
                    cartItemsContainer.append(row);
                });
        
                updateCartSummary(subtotal);
            }
        
            // Function to update the cart count badge
            function updateCartCount() {
                const cart = JSON.parse(localStorage.getItem("cart")) || [];
                const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
                $(".cart-count-badge").text(cartCount);
        
                if (cartCount > 0) {
                    $(".cart-count-badge").show();
                } else {
                    $(".cart-count-badge").hide();
                }
            }
        
            // Function to update cart subtotal and total
            function updateCartSummary(subtotal) {
                $(".cart-summary p strong").eq(0).next().text(`AED ${subtotal.toFixed(2)}`);
                $(".cart-summary p strong").eq(1).next().text(`AED ${subtotal.toFixed(2)}`);
            }
        
            // Function to reset the cart
            function resetCart() {
                // Clear the cart in localStorage
                localStorage.removeItem("cart");
        
                // Update the UI
                updateCart();
                updateCartCount();
        
                // Optional alert or toast for user confirmation
                alert("Your cart has been reset!");
            }
        
            // Handle quantity changes
            $(document).on("input", ".quantity-input", function () {
                const itemId = parseInt($(this).data("id"), 10);
                const newQuantity = parseInt($(this).val(), 10);
        
                let cart = JSON.parse(localStorage.getItem("cart")) || [];
                const itemIndex = cart.findIndex((item) => item.id === itemId);
        
                if (itemIndex !== -1) {
                    if (newQuantity > 0) {
                        cart[itemIndex].quantity = newQuantity;
                    } else {
                        cart.splice(itemIndex, 1);
                    }
                    localStorage.setItem("cart", JSON.stringify(cart));
                    updateCart();
                    updateCartCount();
                }
            });
        
            // Handle item removal
            $(document).on("click", ".remove-item-btn", function () {
                const itemId = parseInt($(this).data("id"), 10);
        
                let cart = JSON.parse(localStorage.getItem("cart")) || [];
                cart = cart.filter((item) => item.id !== itemId);
                localStorage.setItem("cart", JSON.stringify(cart));
                updateCart();
                updateCartCount();
            });
        });
        

        // Event handler for thumbnails
        $("#image-thumbnails").on("click", ".thumbnail", function () {
            const index = $(this).data("index");
            $("#product-image").attr("src", product.images[index]);
        });

        // Handle Add to Cart button
        $("#add-to-cart").on("click", function () {
            // Fetch cart from localStorage
            let cart = JSON.parse(localStorage.getItem("cart")) || [];
        
            // Check if the product already exists in the cart
            const existingProduct = cart.find((item) => item.id === product.id);
        
            if (existingProduct) {
                existingProduct.quantity += 1; // Increment quantity if already in cart
            } else {
                cart.push({ ...product, quantity: 1 }); // Add product to the cart with quantity
            }
        
            // Save updated cart back to localStorage
            localStorage.setItem("cart", JSON.stringify(cart));
        
            // Update the badge count
            updateCartCount();

            // Show toast notification
            showToast(`${product.name} has been added to your cart!`);
        });

        // Display related products
        displayRelatedProducts(product.category, product.id);
    } else {
        $("body").html("<h1>Product not found!</h1>");
    }

    function showToast(message) {
        const toastContainer = document.getElementById("toast-container");

        // Create the toast element
        const toast = document.createElement("div");
        toast.classList.add("toast");
        toast.textContent = message;

        // Append the toast to the container
        toastContainer.appendChild(toast);

        // Remove the toast after the animation ends (3 seconds)
        setTimeout(() => {
            toast.remove();
        }, 3000); // Matches the animation duration
    }

    // Display related products
    function displayRelatedProducts(category, currentProductId) {
        const relatedProducts = allProducts.filter(
            (p) => p.category === category && p.id !== currentProductId
        );

        if (relatedProducts.length === 0) {
            $("#related-products-container").html("<p>No related products available.</p>");
            return;
        }

        document.addEventListener("DOMContentLoaded", function () {
            // Call updateCartCount on page load
            updateCartCount();
        
            // Function to update cart count badge
            function updateCartCount() {
                const cart = JSON.parse(localStorage.getItem("cart")) || [];
                const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
                const badge = document.querySelector(".cart-count-badge");
        
                if (badge) {
                    badge.textContent = cartCount; // Update badge with the latest count
                }
            }
        });
        
        

        const relatedHTML = relatedProducts
            .map(
                (product) => `
                <a href="/product-details?id=${product.id}" class="related-product-link">
                    <div class="related-product">
                        <img src="${product.images[0]}" alt="${product.name}">
                        <h3>${product.name}</h3>
                        <p><strong>Price:</strong> AED ${product.price}</p>
                        <p><strong>Rating:</strong> ${product.rating}⭐</p>
                    </div>
                </a>
            `
            )
            .join("");

        $("#related-products-container").html(relatedHTML);
    }

    // Update the cart count in the header
    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

        // Update the cart count badge
        $(".cart-count-badge").text(cartCount);

        // Show or hide the badge based on count
        if (cartCount > 0) {
            $(".cart-count-badge").show();
        } else {
            $(".cart-count-badge").hide();
        }
    }

    // Populate thumbnails dynamically
    const thumbnailsContainer = $("#image-thumbnails");
    thumbnailsContainer.empty();
    product.images.forEach((image, index) => {
        const thumbnailHTML = `
            <img src="${image}" alt="Thumbnail ${index + 1}" class="thumbnail" data-index="${index}">
        `;
        thumbnailsContainer.append(thumbnailHTML);
    });

    // Initialize the cart count on page load
    updateCartCount();
});

})
