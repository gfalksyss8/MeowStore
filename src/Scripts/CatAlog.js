// Catalog fetch and render
const url = "https://api.thecatapi.com/v1/breeds";
const api_key = "live_T42Boy2MViIi2batz3T2uCvrBuBmsgmmGDHJ8XPlbMh6fUh99TXnPBvVu7Gxkx84";

let currentPage = 1;
const itemsPerPage = 12;

let allBreeds = [];
let filteredBreeds = [];

let searchTerm = "";

function renderPage(page) {
  const grid = document.getElementById("catGrid");
  grid.innerHTML = "";

  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  const pageBreeds = filteredBreeds.slice(start, end);

  pageBreeds.forEach(breed => {

    const imgUrl = breed.reference_image_id
      ? `https://cdn2.thecatapi.com/images/${breed.reference_image_id}.jpg`
      : "";

    const card = document.createElement("div");
    card.classList.add("catCard");

    const img = document.createElement("img");
    img.src = imgUrl || "../img/cat-solid.png";
    img.alt = `${breed.name} Cat`;

    const info = document.createElement("div");
    info.classList.add("catInfo");

    const title = document.createElement("h2");
    title.innerText = breed.name;

    const origin = document.createElement("p");
    origin.innerText = breed.origin;

    const buttonRow = document.createElement("div");
    buttonRow.classList.add("buttonRow");

    const viewButton = document.createElement("button");
    viewButton.innerText = "View";

    viewButton.addEventListener("click", () => {
      window.location.href = `breed.html?id=${breed.id}`;
    });

    const cartButton = document.createElement("button");
    cartButton.innerHTML = `<i class="fa-solid fa-cart-shopping"></i>`;
    cartButton.classList.add("cartIconButton");

    cartButton.addEventListener("click", () => {
      addToCart(breed);
    });

    buttonRow.appendChild(viewButton);
    buttonRow.appendChild(cartButton);

    info.appendChild(title);
    info.appendChild(origin);
    info.appendChild(buttonRow);

    card.appendChild(img);
    card.appendChild(info);

    grid.appendChild(card);
  });
}

function renderPagination() {
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";

  const totalPages = Math.ceil(filteredBreeds.length / itemsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;

    if (i === currentPage) {
      btn.classList.add("active");
    }

    btn.addEventListener("click", () => {
      currentPage = i;
      renderPage(currentPage);
      renderPagination();
    });

    pagination.appendChild(btn);
  }
}

function applyFilters() {

  filteredBreeds = allBreeds.filter(breed => {
    return breed.name.toLowerCase().includes(searchTerm.toLowerCase());

  });

  currentPage = 1;

  renderPage(currentPage);
  renderPagination();
}

fetch(url, {
  headers: {
    'x-api-key': api_key
  }

})
.then(res => res.json())
.then(breeds => {
  allBreeds = breeds;
  filteredBreeds = allBreeds;

  renderPage(currentPage);
  renderPagination();
});

// Listen to search input box
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", (e) => {

  searchTerm = e.target.value;

  applyFilters();

});