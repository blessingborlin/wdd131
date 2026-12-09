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
form.addEventListener("submit", (event) => {
    event.preventDefault();

    let orderCount = Number(localStorage.getItem("orderCount")) || 0;

    orderCount++;

    localStorage.setItem("orderCount", orderCount);

    message.textContent = `Thanks for the order. Your order is ready to deliver.`;
});