const choices = document.querySelectorAll('input[name="order"]');
const orderBox = document.querySelector("#orderBox");

choices.forEach(choice => {
  choice.addEventListener("change", () => {
    orderBox.hidden = choice.value !== "yes";
  });
});

const form = document.querySelector("form");
const successMessage = document.querySelector("#successMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.hidden = false;
  form.reset();
  successMessage.textContent = `Thanks for the order. Your order is ready to deliver.`;
});

const message = document.querySelector("#message");

message.textContent = `Would you like to order from us?`;
message.textContent = `Thanks for the order. Your order is ready to deliver.`;

const orderForm = document.querySelector("#orderForm");
const foodSelect = document.querySelector("#food");
const priceDisplay = document.querySelector("#price");
const message = document.querySelector("#message");

const foodPrices = {
    "Chicken and vegetable salad": 4500,
    "Vegetable soup": 3500,
    "Grilled steak": 7000,
    "Spicy chicken stew": 4000,
    "Pancakes": 2500,
    "Mini doughnuts": 2000,
    "egg, avocado and vegetables": 3500,
    "Grilled chicken salad": 5000,
    "Pasta with mixed vegetables": 4000,
    "Jollof rice": 3000
};

function checkOrder() {
    const selected = document.querySelector('input[name="order"]:checked');

    if (selected && selected.value === "yes") {
        foodSelect.hidden = false;
        message.textContent = "";
    } else if (selected && selected.value === "no") {
        foodSelect.hidden = true;
        priceDisplay.textContent = "";
        message.textContent = `Thank you for visiting us!`;
    }
}

document.querySelectorAll('input[name="order"]').forEach(radio => {
    radio.addEventListener("change", checkOrder);
});

function showPrice() {
    const price = foodPrices[foodSelect.value];

    priceDisplay.textContent = price
        ? `Price: ₦${price.toLocaleString()}`
        : "";
}

foodSelect.addEventListener("change", showPrice);

function submitOrder(event) {
  event.preventDefault();

  const selected = document.querySelector('input[name="order"]:checked');

  if (!selected) {
    message.textContent = `Please select Yes or No.`;
     return;
  }

  if (selected.value === "yes" && !foodSelect.value) {
    message.textContent = `Please select your food.`;
    return;
  }

  if (selected.value === "yes") {
        let orders = Number(localStorage.getItem("orders")) || 0;
        orders++;
        localStorage.setItem("orders", orders);

        message.textContent = `Thanks for the order. Your order is ready to deliver.`;
  } else {
      message.textContent = `Thank you for contacting us!`;
  }
}

orderForm.addEventListener("submit", submitOrder);
 