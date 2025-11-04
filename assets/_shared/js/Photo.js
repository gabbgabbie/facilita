export class Photo {

    #id;
    #product_id;
    #photo;

    constructor(id, product_id, photo) {
        this.#id = id;
        this.#product_id = product_id;
        this.#photo = photo;
    }

    getId = function () {
        return this.#id;
    }

    getProductId = function () {
        return this.#product_id;
    }

    getPhoto = function () {
        return this.#photo;
    }

    setProductId = function (product_id) {
        this.#product_id = product_id;
    }
    setPhoto = function (photo) {
        this.#photo = photo;
    }

    findAll = async function (productID) {
        try {
            const response = await fetch(`http://localhost/facilita/api/photos/product/${productID}`, {
                method: "GET",
                headers: { token: token },
            });
            const data = await response.text();

            console.log(data);
        } catch (err) {
            console.error("Erro ao listar fotos:", err);
        }
    }

    insert = async function (form) {
        if (!productID) {
            console.log("Selecione um produto antes de enviar fotos");
            return;
        }

        const files = photoInput.files;
        if (!files.length) {
            console.log("Selecione ao menos uma foto");
            return;
        }

        try {
            const response = await fetch("http://localhost/facilita/api/photos/", {
                method: "POST",
                headers: { token: token },
                body: form
            });
            const data = await response.text();

            console.log(data);
        } catch (err) {
            console.error("Erro ao fazer upload da foto:", err);
        }
    }
    
}