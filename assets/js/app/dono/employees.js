import { Toast } from "/facilita/assets/_shared/js/Toast.js";

    const toast = new Toast();
    const token = localStorage.getItem("token");
    const usuario = JSON.parse(localStorage.getItem("user-logado"));
    const cafeID = usuario.cafe_id;

    const editModal = document.querySelector("#edit-modal");
    const editForm = document.querySelector("#edit-employee-form");

    // listar funcionarios
    async function listEmployees() {
        try {
            const response = await fetch(`http://localhost/facilita/api/users/employees/${cafeID}`, {
                method: "GET",
                headers: { "token": token },
            });

            const data = await response.json();

            if (data.type == "error") {
                toast.show(data.message);
                return;
            }

            const table = document.querySelector(".employees-table");
            table.innerHTML = "";

            data.data.forEach(employee => {
                const tr = document.createElement("tr");
                tr.dataset.id = employee.id;

                tr.innerHTML = `
                    <td>
                        <div class="employee-info">
                            <div class="employee-photo">
                                <img src="http://localhost/facilita/storage/images/${employee.photo}" alt="Foto">
                            </div>
                            <div>${employee.name}</div>
                        </div>
                    </td>
                    <td>${employee.email}</td>
                    <td>${employee.phone}</td>
                    <td class="actions-cell">
                        <div class="action-icon edit-icon"><i class="fas fa-edit"></i></div>
                        <div class="action-icon delete-icon"><i class="fas fa-trash"></i></div>
                    </td>
                `;
                table.appendChild(tr);
                
                const editButton = tr.querySelector(".edit-icon");
                editButton.employee = employee
            });

        } catch (err) {
            console.error("Erro ao listar funcionários:", err);
        }
    }

    listEmployees();

    // add funcionarios
    const formRegister = document.querySelector("#employee-form");
    formRegister.addEventListener("submit", async (e) => {
        e.preventDefault();
        const formData = new FormData(formRegister);
        formData.append("cafe_id", cafeID);

        try {
            const response = await fetch("http://localhost/facilita/api/users/addEmployee", {
                method: "POST",
                headers: { "token": token },
                body: formData,
            });

            const data = await response.json();
            toast.show(data.message, data.type);

            if (response.ok) setTimeout(() => location.reload(), 3000);

        } catch (err) {
            console.error("Erro ao adicionar funcionário:", err);
        }
    });