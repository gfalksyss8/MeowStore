const url = "https://api.thecatapi.com/v1/breeds";
const api_key= "live_T42Boy2MViIi2batz3T2uCvrBuBmsgmmGDHJ8XPlbMh6fUh99TXnPBvVu7Gxkx84";

fetch(url, {
  headers: {
    'x-api-key': api_key
  }
})
.then(res => res.json())
.then(breeds => {
    const grid = document.getElementById("catGrid");
    grid.innerHTML = "";

    breeds.slice(0, 12).forEach(breed => {

        const imgUrl = breed.reference_image_id
            ? `https://cdn2.thecatapi.com/images/${breed.reference_image_id}.jpg`
            : "";

        const card = document.createElement("div");
        card.classList.add("catCard");

        const img = document.createElement("img");
        img.src = imgUrl;

        const info = document.createElement("div");
        info.classList.add("catInfo");

        const title = document.createElement("h3");
        title.innerText = breed.name;

        const button = document.createElement("button");
        button.innerText = "View";

        info.appendChild(title);
        info.appendChild(button);

        card.appendChild(img);
        card.appendChild(info);

        grid.appendChild(card);
    });
});