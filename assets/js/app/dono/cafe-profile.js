import { Cafe } from "/facilita/assets/_shared/js/Cafe.js";

const usuario = JSON.parse(localStorage.getItem("user-logado"));
const cafe = new Cafe(); 

document.addEventListener("DOMContentLoaded", async () => {
  await cafe.findById(usuario);

  const form = document.querySelector("#cafeteriaForm");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    await cafe.update(form);
  });
});
