let cartCount = 0;

function addToCart(product, price) {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;
    alert(product + " added to cart!");
}

function scrollToProducts() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

function submitForm(event) {
    event.preventDefault();
    alert("Thank you for contacting H.A Jewellery!");
}

function showSection(section) {
  document.getElementById("product-card").classList.add("hidden");
  document.getElementById("cart").classList.add("hidden");

  document.getElementById(section).classList.remove("hidden");

  if (section === "cart") loadCart();
}