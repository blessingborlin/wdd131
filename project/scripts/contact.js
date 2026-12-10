 const choices = document.querySelectorAll('input[name="order"]');
const orderBox = document.querySelector("#orderBox");

choices.forEach(choice => {
  choice.addEventListener("change", () => {
    orderBox.hidden = choice.value !== "yes";
  });
});
const form = document.querySelector("form");
const successMessage = document.querySelector("#successMessage");
