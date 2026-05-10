const url = "https://api.thecatapi.com/v1/breeds";
const api_key= "live_T42Boy2MViIi2batz3T2uCvrBuBmsgmmGDHJ8XPlbMh6fUh99TXnPBvVu7Gxkx84";

const params = new URLSearchParams(window.location.search);
const breedId = params.get("id");

fetch(url, {
  headers: {
    'x-api-key': api_key
  }
})
.then(res => res.json())
.then(breeds => {
  const breed = breeds.find(b => b.id === breedId);

  if (!breed) return;

  document.body.dataset.pageTitle = breed.name;

  document.getElementById("catName").innerText = breed.name;
  document.getElementById("catDescription").innerText = breed.description;

  console.log(breed.reference_image_id);
  console.log(breed.name);

  const imgUrl = breed.reference_image_id
    ? `https://cdn2.thecatapi.com/images/${breed.reference_image_id}.jpg`
    : "";

  document.getElementById("catImage").src = imgUrl;

  setupAddToCart(breed);
});

// Create button for adding to local storage
function setupAddToCart(breed) {
    const button = document.querySelector(".cartButton");

    button.addEventListener("click", () => {
        addToCart({
            id: breed.id,
            name: breed.name,
            quantity: 1,
            price: 500,
            reference_image_id: breed.reference_image_id
        });
    });
}