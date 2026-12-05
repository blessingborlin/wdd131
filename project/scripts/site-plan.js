document.getElementById("lastModified").textContent = document.lastModified;
document.getElementById("lastModified").textContent = "Last Modified: " + document.lastModified;
const year = new Date().getFullYear();
document.getElementById("currentyear").textContent = year;
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");

    if (navigation.classList.contains("open")) {
        menuButton.textContent = "✖";
    } else {
        menuButton.textContent = "☰";
    }
});
const products = [
    { name: "French fries", price: 500 },
    { name: "Vegetable soup", price: 300 },
    { name: "Mixed vegetable salad", price: 200 }
];

products.forEach(function(product) {
    console.log(`${product.name} costs $${product.price}`);
});
const food = {
  name: "French fries",
  price: 4000


};

document.querySelector("#foodName").textContent = food.name;
if (price > 5000) {
  console.log("Expensive meal");
} else {
  console.log("Affordable meal");
}