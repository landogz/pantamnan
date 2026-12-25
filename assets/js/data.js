window.Pantamnan = window.Pantamnan || {};

window.Pantamnan.loadSiteData = function loadSiteData() {
  return axios
    .get(window.Pantamnan.asset("assets/data/site.json"), {
      headers: { Accept: "application/json" },
    })
    .then(function (response) {
      window.Pantamnan.config = response.data;
      return response.data;
    })
    .catch(function () {
      window.Pantamnan.config = {
        name: "Pantamnan Resort",
        tagline: "Your Home Away from Home",
        phoneDisplay: "0919 280 0668",
        phoneHref: "tel:+639192800668",
        email: "pantamnanresort@gmail.com",
        emailAlt: "pantamnanresortmain@gmail.com",
        facebook: "https://www.facebook.com/profile.php?id=100064086880004",
        booking: "https://www.booking.com/hotel/ph/pantamnan-resort.html",
        diningPhoneDisplay: "0995 531 5579",
        diningPhoneHref: "tel:+639955315579",
        address: "Purok 5, Sitio Baba, Danacbunga, Botolan, Zambales 2202",
        plusCode: "7XRX+2Q7",
        checkIn: "2:00 PM",
        checkOut: "11:00 AM",
        rating: "4.3",
        reviewCount: "15",
        fromRate: "₱3,600",
        mapEmbed: "https://maps.google.com/maps?q=15.290047,119.999425&z=16&output=embed",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Pantamnan+Resort+Botolan+Zambales",
      };
      return window.Pantamnan.config;
    });
};
