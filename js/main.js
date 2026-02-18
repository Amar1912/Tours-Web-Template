document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Thank you! We will contact you shortly.");
  this.reset();
});

// CTA button click feedback
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Thank you for your interest! We will contact you soon.");
  });
});

// LOCATIONS SEARCH & FILTER
if (document.querySelector(".locations-page")) {
  const searchInput = document.getElementById("searchInput");
  const regionFilter = document.getElementById("regionFilter");
  const cards = document.querySelectorAll(".destination-card");

  function filterLocations() {
    const searchValue = searchInput.value.toLowerCase();
    const regionValue = regionFilter.value;

    cards.forEach(card => {
      const name = card.dataset.name;
      const region = card.dataset.region;

      const matchesSearch = name.includes(searchValue);
      const matchesRegion =
        regionValue === "all" || region === regionValue;

      card.style.display =
        matchesSearch && matchesRegion ? "block" : "none";
    });
  }

  searchInput.addEventListener("input", filterLocations);
  regionFilter.addEventListener("change", filterLocations);
}

// PACKAGE ITINERARY ACCORDION
if (document.querySelector(".package-page")) {
  document.querySelectorAll(".day-title").forEach(title => {
    title.addEventListener("click", () => {
      const content = title.nextElementSibling;
      content.style.display =
        content.style.display === "block" ? "none" : "block";
    });
  });
}

// REVIEWS FILTER
if (document.querySelector(".reviews-page")) {
  const ratingFilter = document.getElementById("ratingFilter");
  const reviews = document.querySelectorAll(".review-card");

  ratingFilter.addEventListener("change", () => {
    const value = ratingFilter.value;

    reviews.forEach(review => {
      const rating = review.dataset.rating;
      review.style.display =
        value === "all" || rating === value ? "block" : "none";
    });
  });
}

