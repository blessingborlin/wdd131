document.getElementById("lastModified").textContent = document.lastModified;
document.getElementById("lastModified").textContent = "Last Modified: " + document.lastModified;
const year = new Date().getFullYear();
document.getElementById("currentyear").textContent = year;

const productSelect = document.querySelector("#productName");

products.forEach((product) => {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = product.name;
    productSelect.appendChild(option);
});

let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

document.querySelector("#reviewCount").textContent = reviewCount;
reviewCount++;

localStorage.setItem("reviewCount", reviewCount);

document.querySelector("#reviewCount").textContent = reviewCount;

const products = [
  {
    id: "fc-1888",
    name: "flux capacitor",
    averagerating: 4.5
  },
  {
    id: "fc-2050",
    name: "power laces",
    averagerating: 4.7
  },
  {
    id: "fs-1987",
    name: "time circuits",
    averagerating: 3.5
  },
  {
    id: "ac-2000",
    name: "low voltage reactor",
    averagerating: 3.9
  },
  {
    id: "jj-1969",
    name: "warp equalizer",
    averagerating: 5.0
  }
];

