fetch("header.html")
  .then(res => res.text())
  .then(html => {
    document.getElementById("header-placeholder").innerHTML = html;

    const title = document.body.dataset.pageTitle;

    document.getElementById("pageTitle").innerText = title;
  });

fetch("footer.html")
  .then(res => res.text())
  .then(html => {
    document.getElementById("footer-placeholder").innerHTML = html;
  });

fetch("nav.html")
  .then(res => res.text())
  .then(html => {
    document.getElementById("nav-placeholder").innerHTML = html;
  });

const nav = document.querySelector("nav");

const sentinel = document.createElement("div");
nav.parentNode.insertBefore(sentinel, nav);

const observer = new IntersectionObserver(
  ([entry]) => {
    if (!entry.isIntersecting) {
      nav.classList.add("is-sticky");
    } else {
      nav.classList.remove("is-sticky");
    }
  },
  {
    rootMargin: "-5px 0px 0px 0px", // matches your top offset
    threshold: 0
  }
);

observer.observe(sentinel);