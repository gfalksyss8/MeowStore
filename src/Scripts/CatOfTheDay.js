// Get date
function getDate() {
  return new Date().toISOString().split("T")[0];
}

const url = "https://api.thecatapi.com/v1/images/search?has_breeds=1";
const api_key= "live_T42Boy2MViIi2batz3T2uCvrBuBmsgmmGDHJ8XPlbMh6fUh99TXnPBvVu7Gxkx84";

const today = getDate();
const savedDate = localStorage.getItem("cotdDate");
const savedCat = localStorage.getItem("cotdData");

// Check if saved date is same as current
if (savedDate === today && savedCat) {
    displayCat(JSON.parse(savedCat));
}
else {
  fetch(url, {
    headers: {
      'x-api-key': api_key
    }
  })

  .then(response => response.json())
  .then(data => {
    const id = data[0].id;
    const urlWithId = `https://api.thecatapi.com/v1/images/${id}`;

    return fetch(urlWithId, {
      headers: {
        'x-api-key': api_key
      }
    });
    })
    .then(response => response.json())
    .then(data => {

        localStorage.setItem("cotdDate", today);
        localStorage.setItem("cotdData", JSON.stringify(data));

        displayCat(data);
    })
  .catch(error => console.log(error));
}

// Show chosen cat
function displayCat(data) {

    document.getElementById("catImage").src = data.url;

    const breed = data.breeds[0];

    if (breed) {

        document.getElementById("catName").innerText = breed.name;

        document.getElementById("catDescription").innerText =
            breed.description;

        document.getElementById("catNav").href =
            `breed.html?id=${breed.id}`;

        renderRating("affectionBar", breed.affection_level);
        renderRating("intelligenceBar", breed.intelligence);
        renderRating("energyBar", breed.energy_level);
        renderRating("vocalisationBar", breed.vocalisation);
        renderRating("strangerBar", breed.stranger_friendly);
        renderRating("dogBar", breed.dog_friendly);
    }
}

// Create container and create blocks inside for rating
function renderRating(containerId, value) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    const color = getRatingColor(value);

    for (let i = 0; i < 5; i++) {
        const block = document.createElement("div");
        block.classList.add("rating-block");

        if (i < value) {
            block.classList.add("filled", color);
        }

        container.appendChild(block);
    }
}

// Decides rating bar color
function getRatingColor(value) {
    if (value <= 1) return "red";
    if (value <= 3) return "yellow";
    return "green";
}