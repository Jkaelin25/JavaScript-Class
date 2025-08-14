
const data = [
  {
    id: 1,
    name: "Invicta Men's Pro Diver",
    img: "https://m.media-amazon.com/images/I/71e04Q53xlL._AC_UY879_.jpg",
    price: 74,
    cat: "Dress",
  },
  {
    id: 11,
    name: "Invicta Men's Pro Diver 2",
    img: "https://m.media-amazon.com/images/I/71e04Q53xlL._AC_UY879_.jpg",
    price: 74,
    cat: "Dress",
  },
  {
    id: 2,
    name: "Timex Men's Expedition Scout ",
    img: "https://m.media-amazon.com/images/I/91WvnZ1g40L._AC_UY879_.jpg",
    price: 40,
    cat: "Sport",
  },
  {
    id: 3,
    name: "Breitling Superocean Heritage",
    img: "https://m.media-amazon.com/images/I/61hGDiWBU8L._AC_UY879_.jpg",
    price: 200,
    cat: "Luxury",
  },
  {
    id: 4,
    name: "Casio Classic Resin Strap ",
    img: "https://m.media-amazon.com/images/I/51Nk5SEBARL._AC_UY879_.jpg",
    price: 16,
    cat: "Sport",
  },
  {
    id: 5,
    name: "Garmin Venu Smartwatch ",
    img: "https://m.media-amazon.com/images/I/51kyjYuOZhL._AC_SL1000_.jpg",
    price: 74,
    cat: "Casual",
  },
];

//select key DOM nodes from filter.html
//we want to select a place where the product cards will be inserted
//lay out some css that we created with each card css tie-in
const productsContainer = document.querySelector(".products");
//select the search input field
const searchInput = document.querySelector(".search");
//select the category filter dropdown
const categoriesContainer = document.querySelector(".cats");

const priceRange = document.querySelector(".priceRange");

const priceValue = document.querySelector(".priceValue");

//render or create product cards into .products
//purpose: turn an array of products into a html crad and inject into <div class = "products">
//replace the inner content of <div class = "products"> with the product cards\
const displayProducts = (filteredProducts) => {
    productsContainer.innerHTML = filteredProducts.map((product) => 
        `<div class="product">
            <img src="${product.img}" alt="${product.name}">
            <span class="name">${product.name}</span>
            <span class="priceText">$${product.price}</span>
        </div>`
    ).join("");
};
//render all products on page load
displayProducts(data);

//add search functionality
//purpose: filter products based on user input in the search field
searchInput.addEventListener("keyup", (e) => {
    const value = e.target.value.toLowerCase();
    if (value) {
        displayProducts(data.filter((item) => item.name.toLowerCase().indexOf(value) !== -1));
    } else {
        displayProducts(data);
    }
});

const  setCategories = () => {
    const allCats = data.map((item) => item.cat);
    const categories = [
        "ALL",
        ...allCats.filter((item, i) => allCats.indexOf(item) === i)
    ];
    categoriesContainer.innerHTML = categories.map((cat) => 
    `<span class="cat">${cat}</span>`
).join("");

categoriesContainer.addEventListener("click", (e) => {
    if (!e.target.classList.contains("cat")) return;
        const selectedCat = e.target.textContent;
        if (selectedCat === "ALL") {
            displayProducts(data);
        } else {
            displayProducts(data.filter((item) => item.cat === selectedCat));
         }
    });
}

//add price range functionality
const setPrices = () => {
const priceList = data.map((item) => item.price);
const minPrice = Math.min(...priceList);
const maxPrice = Math.max(...priceList);

priceRange.min = minPrice;
priceRange.max = maxPrice;
priceRange.value = maxPrice;

priceValue.textContent = `$${maxPrice}`;

priceRange.addEventListener("input", (e) => {
    const current = Number(e.target.value);
    priceValue.textContent = "$" + current;
    displayProducts(data.filter((item) => item.price <= current));
});
}
setPrices();


setCategories();


