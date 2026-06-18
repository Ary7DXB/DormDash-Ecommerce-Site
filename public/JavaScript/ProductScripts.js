$(document).ready(function () {
    const categoryIcons = {
        stationery: "fa-pencil-alt",
        gadgets: "fa-laptop",
        books: "fa-book",
    };

    document.addEventListener("DOMContentLoaded", () => {
        const dropdowns = document.querySelectorAll(".dropdown");
    
        dropdowns.forEach((dropdown) => {
            const dropdownContent = dropdown.querySelector(".dropdown-content");
    
            dropdown.addEventListener("mouseenter", () => {
                dropdownContent.style.display = "block";
            });
    
            dropdown.addEventListener("mouseleave", () => {
                dropdownContent.style.display = "none";
            });
        });
    
        // Close dropdowns if clicked outside
        window.addEventListener("click", (e) => {
            if (!e.target.closest(".dropdown")) {
                dropdowns.forEach((dropdown) => {
                    dropdown.querySelector(".dropdown-content").style.display = "none";
                });
            }
        });
    });
    
    const allProducts = [
        { id: 1, name: "Irmanas Spiral Notebook", category: "stationery", price: 15.0, rating: 4.3, delivery_time: "2-3 days", image_url: "https://m.media-amazon.com/images/I/61m5H1fYccL.jpg" },
        { id: 2, name: "Uniball: Pen Set (6pc)", category: "stationery", price: 5.0, rating: 4.0, delivery_time: "1-2 days", image_url: "https://www.bayzon.com/images/productimages/1618708726Uniball_Uni_Pin_Fine_Liner_Drawing_Pen_Set_Black_.jpg" },
        { id: 3, name: "MacBook Pro 14-inch", category: "gadgets", price: 8999.0, rating: 4.8, delivery_time: "3-5 days", image_url: "https://iphone-dubai.com/image/cache/catalog/Macbook/MacBook%20Pro%20(2021)%20With%2014-Inch%20dubai,%20uae,%20price-1000x1000.jpg" },
        { id: 4, name: "Samsung Galaxy Tab S7", category: "gadgets", price: 2499.0, rating: 4.6, delivery_time: "2-4 days", image_url: "https://m.media-amazon.com/images/I/51C26Rdpx7L.jpg" },
        { id: 5, name: "Post-it Sticky Notes", category: "stationery", price: 6.0, rating: 4.6, delivery_time: "1-2 days", image_url: "https://m.media-amazon.com/images/I/71YTyOk6lpL._AC_UF894,1000_QL80_.jpg" },
        { id: 7, name: "AirPods Pro 2", category: "gadgets", price: 950.0, rating: 4.3, delivery_time: "3-5 days", image_url: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/airpods-pro-2-hero-select-202409_FV1_FMT_WHH?wid=752&hei=636&fmt=jpeg&qlt=90&.v=1725492498882" },
        { id: 8, name: "Principle of Beautiful Web Design Textbook", category: "books", price: 220.0, rating: 4.8, delivery_time: "4-6 days", image_url: "https://assets.justinmind.com/wp-content/uploads/2021/09/web-design-jason-beaird-book.png" },
        { id: 9, name: "Kores Highlighter Pens", category: "stationery", price: 15.0, rating: 4.3, delivery_time: "2-3 days", image_url: "https://shop.ourstore.in/wp-content/uploads/2022/11/ourstore-2022-11-04T061305.626.png" },
    ];

    displaySidebarAndFilters();
    displayProducts(allProducts);

    $("#search-bar").on("input", applyFilters);
    $("#category-filter, #price-filter, #rating-filter").on("change", applyFilters);
    $("#reset-filters").on("click", resetFilters);

    $(document).on("click", "#categories li", function () {
        const category = $(this).data("category");
        const categorySection = $(`#${category}`);

        if (categorySection.length) {
            $("html, body").animate(
                {
                    scrollTop: categorySection.offset().top - 50,
                },
                800,
                "swing"
            );

            categorySection.addClass("highlight-animation");
            setTimeout(() => {
                categorySection.removeClass("highlight-animation");
            }, 1000);
        }
    });

    function displayProducts(products) {
        const categoriesContainer = $(".main-content");
        categoriesContainer.fadeOut(300, function () {
            categoriesContainer.empty();

            const categories = [...new Set(products.map((p) => p.category))];
            categories.forEach((category) => {
                const categoryProducts = products.filter((p) => p.category === category);

                if (categoryProducts.length > 0) {
                    const sectionHTML = `
                        <section id="${category}">
                            <h2 class="category-heading">
                                <i class="fas ${categoryIcons[category] || "fa-tag"}"></i>
                                ${capitalize(category)}
                            </h2>
                            <div class="product-category" id="${category}-products"></div>
                        </section>
                    `;
                    categoriesContainer.append(sectionHTML);

                    const categoryContainer = $(`#${category}-products`);
                    categoryProducts.forEach((product) => {
                        const productHTML = `
                            <div class="product highlight-new" data-id="${product.id}">
                                <img src="${product.image_url}" alt="${product.name}">
                                <h2>${product.name}</h2>
                                <p class="price">AED ${product.price}</p>
                                <p class="rating">Rating: ${product.rating}⭐</p>
                                <p class="delivery-time">Estimated Delivery: ${product.delivery_time}</p>
                            </div>
                        `;
                        categoryContainer.append(productHTML);
                    });
                }
            });

            if (products.length === 0) {
                categoriesContainer.html("<p>No products found matching your filters.</p>");
            }

            categoriesContainer.fadeIn(300);
            setTimeout(() => $(".highlight-new").removeClass("highlight-new"), 1000);

            $(".product").on("click", function () {
                const productId = $(this).data("id");
                window.location.href = `/product-details?id=${productId}`;
            });
        });
    }

    function displaySidebarAndFilters() {
        const uniqueCategories = [...new Set(allProducts.map((p) => p.category))];

        const sidebar = $("#categories").empty();
        uniqueCategories.forEach((category) => {
            const categoryIcon = categoryIcons[category] || "fa-tag";
            const categoryHTML = `
                <li data-category="${category}">
                    <a href="#${category}">
                        <i class="fas ${categoryIcon} category-icon"></i>
                        ${capitalize(category)}
                    </a>
                </li>
            `;
            sidebar.append(categoryHTML);
        });

        const categoryFilter = $("#category-filter").empty();
        categoryFilter.append('<option value="all">All Categories</option>');
        uniqueCategories.forEach((category) => {
            const filterOptionHTML = `<option value="${category}">${capitalize(category)}</option>`;
            categoryFilter.append(filterOptionHTML);
        });
    }

    function applyFilters() {
        const searchQuery = $("#search-bar").val().toLowerCase();
        const category = $("#category-filter").val();
        const price = $("#price-filter").val();
        const rating = $("#rating-filter").val();

        let filteredProducts = allProducts;

        if (searchQuery) {
            filteredProducts = filteredProducts.filter((product) =>
                product.name.toLowerCase().includes(searchQuery)
            );
        }

        if (category !== "all") {
            filteredProducts = filteredProducts.filter((product) => product.category === category);
        }

        if (price !== "all") {
            filteredProducts = filteredProducts.filter((product) => {
                if (price === "low") return product.price < 100;
                if (price === "medium") return product.price >= 100 && product.price <= 1000;
                if (price === "high") return product.price > 1000;
            });
        }

        if (rating !== "all") {
            filteredProducts = filteredProducts.filter((product) => product.rating >= parseFloat(rating));
        }

        displayProducts(filteredProducts);
    }

    function resetFilters() {
        $("#search-bar").val("");
        $("#category-filter").val("all");
        $("#price-filter").val("all");
        $("#rating-filter").val("all");
        displayProducts(allProducts);
    }

    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
});
