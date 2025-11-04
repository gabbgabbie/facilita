import { HttpUser } from "../../_shared/js/HttpUser.js";
import { Toast } from "../../_shared/js/Toast.js";

const toast = new Toast();
const api = new HttpUser();

export class User {
    // Campos privados
    #id;
    #name;
    #email;
    #password;
    #phone
    #photo;
    #role;
    #verification_code;
    #code_expires_at;
    #deleted;
    #cafe_id;

    constructor (id, name, email, password, phone, photo, role, verification_code, code_expires_at, deleted, cafe_id) {
        this.#id = id;
        this.#name = name;
        this.#email = email;
        this.#password = password;
        this.#phone = phone;
        this.#photo = photo;
        this.#role = role;
        this.#verification_code = verification_code;
        this.#code_expires_at = code_expires_at;;
        this.#deleted = deleted;
        this.#cafe_id = cafe_id;
    }

    // Getters
    getName = function () {
        return this.#name;
    }
    getEmail = function () {
        return this.#email;
    }
    getPassword = function () {
        return this.#password;
    }
    getPhone = function () {
        return this.#phone;
    }
    getPhoto = function () {
        return this.#photo;
    }
    getRole = function () {
        return this.#role;
    }
    getVerificationCode = function () {
        return this.#verification_code;
    }
    getCodeExpiresAt = function () {
        return this.#code_expires_at;
    }
    getDeleted = function () {
        return this.#deleted;
    }
    getCafeId = function () {
        return this.#cafe_id;
    }

    // Setters
    setName = function (name) {
        this.#name = name;
    }
    setEmail = function (email) {
        this.#email = email;
    }
    setPassword = function (password) {
        this.#password = password;
    }
    setPhone = function (phone) {
        this.#phone = phone;
    }
    setPhoto = function (photo) {
        this.#photo = photo;
    }
    setRole = function (role) {
        this.#role = role;
    }
    setVerificationCode = function (verification_code) {
        this.#verification_code = verification_code;
    }
    setCodeExpiresAt = function (code_expires_at) {
        this.#code_expires_at = code_expires_at;
    }
    setDeleted = function (deleted) {
        this.#deleted = deleted;
    }
    setCafeId = function (cafe_id) {
        this.#cafe_id = cafe_id;
    }

    async login() {
        const formObj = {
            email: this.#email,
            password: this.#password,
        };

        try {
            const result = await api.loginUser(formObj);
            console.log(result);

            if (result.status === "success") {
                const { token, user } = result.data;

                localStorage.setItem("token", token);
                localStorage.setItem("user-logado", JSON.stringify(user));

                this.#id = user.id;
                this.#name = user.name;
                this.#role = user.role;
                this.#cafe_id = user.cafe_id;

                if (user.role === "owner") {
                    if (user.cafe_id === null) {
                        window.location.href = "/facilita/app/dono/cadastro";
                    } else {
                        window.location.href = "/facilita/app/dono/";
                    }
                } else if (user.role === "admin") {
                    window.location.href = "/facilita/admin/";
                } else if (user.role === "employee") {
                    window.location.href = "/facilita/app/funcionario/";
                }
            } else {
                toast.show(result.message, result.type);
            }
        } catch (error) {
            console.error("Erro ao fazer login:", error);
            toast.show("Erro ao tentar fazer login. Tente novamente.", "error");
        }
    }

    async insert(form) {
        try {
            const formData = new FormData(form);

            const response = await fetch("http://localhost/facilita/api/users/add", {
                method: "POST",
                body: formData
            });

            const data = await response.json();
            console.log(data);

            toast.show(data.message, data.type);

            if (data.type === "success") {
                setTimeout(() => {
                    window.location.href = "/facilita/login";
                }, 3000);
            }

            return data;
        } catch (error) {
            console.error("erro ao fazer cadastro:", error);
        }
    }

    findAll = async function () {
        try {

        } catch (error) {
            console.error("Erro ao buscar usuários", error);
        }
    }

}