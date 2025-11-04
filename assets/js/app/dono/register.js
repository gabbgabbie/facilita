import { Cafe } from "/facilita/assets/_shared/js/Cafe.js";

const cafe = new Cafe();
let usuario = JSON.parse(localStorage.getItem("user-logado"));
const token = localStorage.getItem("token");
const form = document.querySelector("#form-cadastro");

//console.log(token);

if (!usuario || !token) {
  window.location.href = "/facilita/app/login"
}

// add cafeteria
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  await cafe.createCafe(form);
});
