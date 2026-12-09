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
document.querySelector("#foodName").textContent = food.name;
if (price > 5000) {
  console.log("Expensive meal");
} else {
  console.log("Affordable meal");
}
const form = document.querySelector("#orderForm");
const foodSelect = document.querySelector("#food");
const message = document.querySelector("#message");
const options = document.querySelector("#options");

const meals = [
  { name: "Vegetable Soup", price: 3000 },
  { name: "French fries", price: 3500 },
  { name: "Grilled steak", price: 2500 },
  { name: "Mini doughnuts", price: 1500 }
];

meals.forEach((food) => {
  const option = document.createElement("option");
  option.value = food.name;
  option.textContent = `${food.name} - ₦${food.price}`;
  foodSelect.appendChild(option);
});

function showFoodOptions() {
  options.style.display = "block";
}

function confirmOrder(event) {
  event.preventDefault();

  message.textContent = `Thanks for the order. Your order is ready to deliver.`;

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(foodSelect.value);

  localStorage.setItem("orders", JSON.stringify(orders));
}

document.querySelector("#yes").addEventListener("change", showFoodOptions);

form.addEventListener("submit", confirmOrder);