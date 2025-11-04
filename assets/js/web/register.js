import { User } from "/facilita/assets/_shared/js/User.js";

const usuario = new User();
const formRegister = document.querySelector("#form-cadastro");
formRegister.addEventListener("submit", async (event) => {
    event.preventDefault();
    const user = new User();
    await user.register(formRegister);


});