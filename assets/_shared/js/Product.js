export class Product {

    #id;
    #name;
    #unit;
    #stock_quantity;
    #stock_min;
    #deleted;
    #cafe_id;
    #category_id;   

    constructor(id, name, unit, stock_quantity, stock_min, deleted, cafe_id, category_id) {
        this.#id = id;
        this.#name = name;
        this.#unit = unit;
        this.#stock_quantity = stock_quantity;
        this.#stock_min = stock_min;
        this.#deleted = deleted;
        this.#cafe_id = cafe_id;
        this.#category_id = category_id;
    }

    getId = function () {
        return this.#id;
    }
    getName = function () {
        return this.#name;
    }
    getUnit = function () {
        return this.#unit;
    }
    getStockQuantity = function () {
        return this.#stock_quantity;
    }
    getStockMin = function () {
        return this.#stock_min;
    }  
    getDeleted = function () {
        return this.#deleted;
    }
    getCafeId = function () {
        return this.#cafe_id;
    }
    getCategoryId = function () {
        return this.#category_id;
    }
    setName = function (name) {
        this.#name = name;
    }
    setUnit = function (unit) {
        this.#unit = unit;
    }
    setStockQuantity = function (stock_quantity) {
        this.#stock_quantity = stock_quantity;
    }
    setStockMin = function (stock_min) {
        this.#stock_min = stock_min;
    }
    setDeleted = function (deleted) {
        this.#deleted = deleted;
    }
    setCafeId = function (cafe_id) {
        this.#cafe_id = cafe_id;
    }
    setCategoryId = function (category_id) {
        this.#category_id = category_id;
    }

    findAll = async function (cafeID) {
        const token = localStorage.getItem("token");
        try {
            const response = await fetch(`http://localhost/facilita/api/products/${cafeID}`, {
                method: "GET",
                headers: { token: token },
            });

            const data = await response.text();

            if (data.type == "error") {
                toast.show(data.message);
                return;
            }

            console.log(data);
        
        } catch (err) {
            console.error("Erro ao listar produtos:", err);
        }
    }

    insert = async function (form) {
        try {
            const response = await fetch("http://localhost/facilita/api/products/add", {
                method: "POST",
                headers: { token: token },
                body: form
            });

            const data = await response.text();

            console.log(data);

        } catch (err) {
            console.error("Erro ao adicionar produto:", err);
        }
    }

    findById = async function (id) {
        try {
            const response = await fetch(`http://localhost/facilita/api/products/${id}`, {
                method: "GET",
                headers: { token: token },
            });
            const data = await response.text();

            console.log(data);
        } catch (err) {
            console.error("Erro ao buscar produto:", err);
        }
    }

    update = async function (form) {
        try {
            const response = await fetch("http://localhost/facilita/api/products/update", {
                method: "POST",
                headers: { token: token },
                body: form
            });
            const data = await response.text();

            console.log(data);
        } catch (err) {
            console.error("Erro ao atualizar produto:", err);
        }
    }

    delete = async function (id) {
        try {
            const response = await fetch(`http://localhost/facilita/api/products/delete/id/${id}`, {
                method: "DELETE",
                headers: { token: token },
            });
            const data = await response.text();

            console.log(data);
        } catch (err) {
            console.error("Erro ao deletar produto:", err);
        } 
    }

    uploadPhotos = async function (form) {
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