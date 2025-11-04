import { Toast } from "../../_shared/js/Toast.js";
const toast = new Toast();

export class Cafe {

    #id;
    #name;
    #cnpj;
    #address;
    #deleted;   

    constructor(id, name, cnpj, address, deleted) {
        this.#id = id;
        this.#name = name;
        this.#cnpj = cnpj;
        this.#address = address;
        this.#deleted = deleted;
    }

    getId = function () {
        return this.#id;
    }

    getName = function () {
        return this.#name;
    }

    getCnpj = function () {
        return this.#cnpj;
    }

    getAddress = function () {
        return this.#address;
    }

    getDeleted = function () {
        return this.#deleted;
    }

    setName = function (name) {
        this.#name = name;
    }

    setCnpj = function (cnpj) {
        this.#cnpj = cnpj;
    }

    setAddress = function (address) {
        this.#address = address;
    }
    
    setDeleted = function (deleted) {
        this.#deleted = deleted;
    }

    insert = async function (form) {
        try {
            const usuario = JSON.parse(localStorage.getItem("user-logado"));
            const token = localStorage.getItem("token");

            const formData = new FormData(form);
            const response = await fetch("http://localhost/facilita/api/cafes/add", {
                method: "POST",
                headers: { "token": token },
                body: formData
            });

            const data = await response.json();
            console.log(data);

            if (response.type == "error") {
                toast.show("Erro ao criar cafeteria", "error");
                return;
            }

            toast.show(data.message, data.type);

            this.#id = data.data.id;
            this.#name = data.data.name;
            this.#cnpj = data.data.cnpj;
            this.#address = data.data.address;
            this.#deleted = data.data.deleted;

            const cafeId = this.#id;

            // vincular cafeid
            formCafeId.append("id", cafeId);

            const updateResponse = await fetch("http://localhost/facilita/api/users/update/cafeid", {
                method: "POST",
                headers: { "token": token },
                body: formCafeId
            });

            const updateData = await updateResponse.json();
            console.log(updateData);

            if (updateResponse.type == "error") {
                toast.show("Cafeteria criada, mas erro ao vincular ao usuário", "error");
                return;
            }
            
            usuario.cafe_id = cafeId;
            localStorage.setItem("user-logado", JSON.stringify(usuario));

            window.location.href = "/facilita/app/dono/";

        } catch (err) {
            console.error("erro ao criar cafeteria:", err);
        }
    }

    findById = async function (usuario) {
        if (!usuario?.cafe_id) return;

        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost/facilita/api/cafes/id/${usuario.cafe_id}`, {
                method: "GET",
                headers: { "token": token }
            });

            const data = await response.json();

            if (response.type == "error") {
                //toast.show("Erro ao carregar dados da cafeteria.");
                console.log(data.message);
                return;
            }

            //console.log('funfou');

            this.#id = usuario.cafe_id;
            this.#name = data.data.name;
            this.#cnpj = data.data.cnpj;
            this.#address = data.data.address;
            this.#deleted = data.data.deleted;

            document.querySelector("#inputName").value = this.#name;
            document.querySelector("#inputCnpj").value = this.#cnpj;
            document.querySelector("#inputAddress").value = this.#address;


        } catch (err) {
            console.error("Erro ao carregar cafeteria:", err);
            toast.error("Erro inesperado ao carregar cafeteria.");
        }
    }

    update = async function (form) {
        try {
            const token = localStorage.getItem("token");
            const formData = new FormData(form);
            formData.append("id", this.#id);

            const response = await fetch("http://localhost/facilita/api/cafes/update", {
                method: "POST",
                headers: { "token": token },
                body: formData
            });

            const data = await response.json();

            if (response.type == "error") {
                console.log(data.message);
                return;
            }

            toast.show(data.message, data.type);
            setTimeout(() => location.reload(), 3000);

        } catch (err) {
            console.error("erro ao atualizar cafeteria:", err);
        }
    }

    delete = async function () {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost/facilita/api/cafes/delete/id/${this.#id}`, {
                method: "DELETE",
                headers: { "token": token } 
            });
            const data = await response.json();

            if (response.type == "error") {
                //toast.show("Erro ao deletar cafeteria.", "error");
                console.log(data.message);
                return;
            }

        } catch (err) {
            console.error("erro ao deletar cafeteria:", err);
        }
    }
}