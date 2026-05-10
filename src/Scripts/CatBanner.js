const url = "https://api.thecatapi.com/v1/images/search";

fetch(url)
    .then(res => res.json())
    .then(data => {

        const banner = document.querySelector(".catBanner");

        if (!banner || !data[0]) return;

        banner.style.backgroundImage = `url(${data[0].url})`;
    }
);