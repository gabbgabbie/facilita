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

    formLoad = function (form) {
        console.log(form);
        // percorrer o objeto da classe internamente
       if (form.name) form.name.value = this.#name;
       if (form.email) form.email.value = this.#email;
       if (form.phone) form.phone.value = this.#phone;
       if (form.photo) form.photo.value = this.#photo;
       if (form.role) form.role.value = this.#role;
       if (form.verification_code) form.verification_code.value = this.#verification_code;
       if (form.code_expires_at) form.code_expires_at.value = this.#code_expires_at;
       if (form.cafe_id) form.cafe_id.value = this.#cafe_id;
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

                /*if (user.role === "owner") {
                    if (user.cafe_id === null) {
                        window.location.href = "/facilita/app/dono/cadastro";
                    } else {
                        window.location.href = "/facilita/app/dono/";
                    }
                } else if (user.role === "admin") {
                    window.location.href = "/facilita/admin/";
                } else if (user.role === "employee") {
                    window.location.href = "/facilita/app/funcionario/";
                }*/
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
        const token = localStorage.getItem("token");
        const response = await fetch(`http://localhost/facilita/api/users/`, {
            method: "GET",
            headers: { token }
        });

        const data = await response.json();

        if (data.type === "error") {
            console.log(data.message, data.type);
            return;
        }

        console.log(data);
    }

    findEmployee = async function (cafe_id) {
        const token = localStorage.getItem("token");

        try {
            const response = await fetch(`http://localhost/facilita/api/employees/${cafe_id}`, {
                method: "GET",
                headers: { token: token },
            });
            const data = await response.text();

            console.log(data);
        } catch (err) {
            console.error("Erro ao buscar funcionário:", err);
        }
    }

    findById = async function (id) {
        const token = localStorage.getItem("token");
        try {
            const response = await fetch(`http://localhost/facilita/api/employees/${id}`, {
                method: "GET",
                headers: { token: token },
            });
            const data = await response.text();

            console.log(data);
        } catch (err) {
            console.error("Erro ao buscar usuário:", err);
        }
    }

    insertEmployee = async function (form) {   
        const token = localStorage.getItem("token");
        try {
            const response = await fetch("http://localhost/facilita/api/users/addEmployee", {
                method: "POST",
                headers: { "token": token },
                body: form
            });

            const data = await response.json();
            console.log(data.message, data.type);

        } catch (err) {
            console.error("Erro ao adicionar funcionário:", err);
        }
    }

    update = async function (form) {
        const token = localStorage.getItem("token");
         try {
            const response = await fetch("http://localhost/facilita/api/users/update", {
                method: "POST",
                headers: { "token": token },
                body: form
            });

            const data = await response.json();
            if (!response.ok) {
                console.log(data.message);
                return;
            }
            
            if (data.type == "success") {
                localStorage.setItem("user-logado", JSON.stringify(data.data));
            }

            if (data.trocouEmail){
                localStorage.removeItem("user-logado")
                //window.location.href = "/facilita/login"
            }

        } catch (err) {
            console.error("Erro ao atualizar perfil:", err);
        }
    }

    updatePhoto = async function (form) {
        const file = this.files[0];
        if (!file) {
            console.log("Nenhum arquivo selecionado");
            return;
        }

        const formData = new FormData();
        formData.append("photo", file);

        try {
            const response = await fetch("http://localhost/facilita/api/users/photo", {
                method: "POST",
                headers: { "token": token },
                body: formData
            });

            const data = await response.json();

            if (data.type == "error") {
                toast.error(data.message)
                return;
            }

            // att imagem e localstorage
            fotoPerfil.src = data.data.photo;
            //console.log(fotoPerfil.src)
            usuario.photo = data.data.photo;

            localStorage.setItem("user-logado", JSON.stringify(usuario));
            //location.reload()

        } catch (error) {
            console.error("Erro na requisição:", error);
            alert("não foi possível atualizar a foto: " + error.message);
        }
    }

    resetPassword = async function (form) {
        try {
            const response = await fetch("http://localhost/facilita/api/users/password/reset", {
                method: "POST",
                headers: {token: token},
                body: form
            });

            const data = await response.json();
            console.log(data);
            console.log(data.message, data.type);

            if (data.type == "success") {
                localStorage.removeItem("recoveryEmail");
                localStorage.removeItem("user-logado");
                localStorage.removeItem("token");
            }
        } catch (err) {
            console.error("Erro ao resetar senha:", err);
        }
    }

    verifyCode = async function (form) {        
        try {
            const response = await fetch("http://localhost/facilita/api/users/code/verify-password", {
            method: "POST",
            body: form
            });

            const data = await response.json();
            //console.log(data.data.token);

            console.log(data.message, data.type);
            
            if (data.type == "success") {
                localStorage.setItem("token", data.data.token);
                localStorage.setItem("user-logado", JSON.stringify(data.data.user));
                //window.location.href = "/facilita/senha/reset"
            }

        } catch (err) {
            console.error("erro ao validar código: ", err);
        }
    }

    sendCode = async function (form) {
        try {
            const response = await fetch("http://localhost/facilita/api/users/code/send", {
                method: "POST",
                body: form
            });

            const data = await response.json();
            console.log(data);
            console.log(data.message, data.type);

            if (data.type == "success") {
                localStorage.setItem("recoveryEmail", email);
                //window.location.href = "/facilita/verificação";
            }

        } catch (err) {
            console.error("erro ao enviar email", err);
        }
    }

    updatePassword = async function (form) {
        try {
            const response = await fetch("http://localhost/facilita/api/users/update/password",{
                method: "POST",
                headers: { token: token },
                body: form
            });

            const data = await response.json();
            console.log("dados retornados: ", data);

            if (!response.ok) {
                console.log("Erro na atualização:", data.message);
                return;
            }

            console.log(data.message, data.type);

        } catch (err) {
            console.error("Erro ao atualizar senha:", err);
        }
    }
}