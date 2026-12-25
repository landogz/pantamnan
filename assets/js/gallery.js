window.Pantamnan = window.Pantamnan || {};

(function () {
  const items = [
    { src: "assets/images/pool.jpg", alt: "Outdoor swimming pool at Pantamnan Resort", category: "amenities", title: "Big pool" },
    { src: "assets/images/entrance.jpg", alt: "Pantamnan Resort entrance with I love Pantamnan sign", category: "exterior", title: "Resort entrance" },
    { src: "assets/images/treehouse.jpg", alt: "Wooden treehouse among the trees", category: "amenities", title: "Treehouse" },
    { src: "assets/images/treehouse-stairs.jpg", alt: "Treehouse stairs and nipa hut", category: "amenities", title: "Treehouse stairs" },
    { src: "assets/images/bunk-room.jpg", alt: "Family bunk room with bamboo ceiling", category: "rooms", title: "Family bunk room" },
    { src: "assets/images/lounge.jpg", alt: "Guest lounge with woven ceiling and sofas", category: "amenities", title: "Guest lounge" },
    { src: "assets/images/garden.jpg", alt: "Garden sculptures and kubo structures", category: "exterior", title: "Garden grounds" },
  ];

  function resolved(item) {
    return {
      src: window.Pantamnan.asset(item.src),
      alt: item.alt,
      category: item.category,
      title: item.title,
    };
  }

  function renderGrid(root) {
    root.innerHTML = items
      .map(resolved)
      .map(function (item, index) {
        return (
          '<button class="gallery-item card group cursor-pointer text-left" type="button" data-category="' +
          item.category +
          '" data-index="' +
          index +
          '">' +
          '<img class="h-56 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-64" src="' +
          item.src +
          '" alt="' +
          item.alt +
          '">' +
          '<span class="block px-4 py-3 text-sm font-medium text-forest">' +
          item.title +
          "</span></button>"
        );
      })
      .join("");
  }

  function bindFilters() {
    const buttons = document.querySelectorAll("[data-gallery-filter]");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        const filter = button.getAttribute("data-gallery-filter");
        buttons.forEach(function (other) {
          const active = other === button;
          other.classList.toggle("bg-forest", active);
          other.classList.toggle("text-white", active);
          other.classList.toggle("bg-white", !active);
          other.classList.toggle("text-forest", !active);
          other.setAttribute("aria-pressed", active ? "true" : "false");
        });
        document.querySelectorAll(".gallery-item").forEach(function (card) {
          const show = filter === "all" || card.getAttribute("data-category") === filter;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  function bindLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    const image = document.getElementById("lightbox-image");
    const caption = document.getElementById("lightbox-caption");
    const photos = items.map(resolved);
    let current = 0;

    function show(index) {
      current = (index + photos.length) % photos.length;
      image.src = photos[current].src;
      image.alt = photos[current].alt;
      caption.textContent = photos[current].title;
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
      document.body.classList.add("overflow-hidden");
      document.getElementById("lightbox-close").focus();
    }

    function hide() {
      lightbox.classList.add("hidden");
      lightbox.classList.remove("flex");
      document.body.classList.remove("overflow-hidden");
    }

    document.querySelectorAll(".gallery-item").forEach(function (card) {
      card.addEventListener("click", function () {
        show(Number(card.getAttribute("data-index")));
      });
    });

    document.getElementById("lightbox-close").addEventListener("click", hide);
    document.getElementById("lightbox-prev").addEventListener("click", function () {
      show(current - 1);
    });
    document.getElementById("lightbox-next").addEventListener("click", function () {
      show(current + 1);
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) hide();
    });
    document.addEventListener("keydown", function (event) {
      if (lightbox.classList.contains("hidden")) return;
      if (event.key === "Escape") hide();
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
  }

  window.Pantamnan.mountGallery = function mountGallery() {
    const root = document.getElementById("gallery-grid");
    if (!root) return;
    renderGrid(root);
    bindFilters();
    bindLightbox();
  };
})();
