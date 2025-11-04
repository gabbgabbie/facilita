export class Task {
    #id;
    #description;
    #status;
    #user_id;
    #cafe_id;

    constructor(id, description, status, user_id, cafe_id) {
        this.#id = id;
        this.#description = description;
        this.#status = status;
        this.#user_id = user_id;
        this.#cafe_id = cafe_id;
    }

    getId = function () {
        return this.#id;
    }

    getDescription = function () {
        return this.#description;
    }

    getStatus = function () {
        return this.#status;
    }

    getUserId = function () {
        return this.#user_id;
    }
    getCafeId = function () {
        return this.#cafe_id;
    }

    setDescription = function (description) {
        this.#description = description;
    }

    setStatus = function (status) {
        this.#status = status;
    }

    setUserId = function (user_id) {
        this.#user_id = user_id;
    }

    setCafeId = function (cafe_id) {
        this.#cafe_id = cafe_id;
    }

    insert = async function (form) {
        try {
            const token = localStorage.getItem("token");
            const usuario = JSON.parse(localStorage.getItem("user-logado"));
            form.append("cafe_id", usuario.cafe_id);

            const response = await fetch("http://localhost/facilita/api/tasks/add", {
                method: "POST",
                headers: { token },
                body: new FormData(form)
            });

            const data = await response.json();
           console.log(data.message, data.type);

            //if (data.type == "success") setTimeout(() => location.reload(), 3000);
        } catch (err) {
            console.error("Erro ao criar tarefa:", err);
           console.log("Erro inesperado ao criar tarefa.", "error");
        }
    }

    findAll = async function (tbodyElement) {
        try {
            const token = localStorage.getItem("token");
            const usuario = JSON.parse(localStorage.getItem("user-logado"));

            const response = await fetch(`http://localhost/facilita/api/tasks/${usuario.cafe_id}`, {
                method: "GET",
                headers: { token }
            });

            const data = await response.json();

            if (data.type === "error") {
               console.log(data.message, "error");
                return;
            }

            tbodyElement.innerHTML = "";
            data.data.forEach(task => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td><div class="task-info"><div>${task.description}</div></div></td>
                    <td><div class="task-info"><div>${task.user_name} - ${task.user_email}</div></div></td>
                    <td><span class="stock-status status-low">${task.status}</span></td>
                    <td class="actions-cell">
                        <div class="action-icon view-icon" title="Visualizar"><i class="fas fa-eye"></i></div>
                        <div class="action-icon edit-icon" title="Editar"><i class="fas fa-edit"></i></div>
                        <div class="action-icon delete-icon" title="Excluir"><i class="fas fa-trash"></i></div>
                    </td>
                `;
                tbodyElement.appendChild(tr);
            });

        } catch (err) {
            console.error("Erro ao listar tarefas:", err);
           console.log("Erro ao carregar tarefas.", "error");
        }
    }

    update = async function (form) {
        try {
            const token = localStorage.getItem("token");
            const formData = new FormData(form);
            formData.append("id", this.#id);

            const response = await fetch("http://localhost/facilita/api/tasks/update", {
                method: "POST",
                headers: { token },
                body: formData
            });

            const data = await response.json();
            console.log(data.message, data.type);

            //if (data.type == "success") setTimeout(() => location.reload(), 3000);
        } catch (err) {
            console.error("Erro ao atualizar tarefa:", err);        
        }
    }
    
    delete = async function () {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(`http://localhost/facilita/api/tasks/delete/id/${this.#id}`, {
                method: "DELETE",
                headers: { token }
            });

            const data = await response.json();
            console.log(data.message, data.type);

            //if (data.type == "success") setTimeout(() => location.reload(), 3000);
        } catch (err) {
            console.error("Erro ao deletar tarefa:", err);
        }
    }

}