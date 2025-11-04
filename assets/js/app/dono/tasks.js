import { Toast } from "/facilita/assets/_shared/js/Toast.js";

const toast = new Toast();
const token = localStorage.getItem("token");
const usuario = JSON.parse(localStorage.getItem("user-logado"));
const cafeID = usuario.cafe_id
try {
    const response = await fetch(`http://localhost/facilita/api/users/employees/${cafeID}`, {
        method: "GET",
        headers: { "token": token },
    });

    const data = await response.json();

    if (data.type == "error") {
        toast.show(data.message);
    }

    const select = document.querySelector('.form-select')
    data.data.forEach(employee => {
        const option = document.createElement('option');
        option.value = employee.id;
        option.textContent = `${employee.name} - ${employee.email}`
        select.appendChild(option)
    });

    } catch (err) {
        console.error("Erro ao listar funcionário:", err);
    }

    const formTask = document.querySelector('#task-form');
    formTask.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(formTask);
        formData.append("cafe_id", cafeID);

        try {
            const response = await fetch("http://localhost/facilita/api/tasks/add", {
                method: "POST",
                headers: { "token": token },
                body: formData,
            });

            const data = await response.json();
            toast.show(data.message, data.type);

            if (response.ok) setTimeout(() => location.reload(), 3000);

        } catch (err) {
            console.error("Erro ao criar tarefa:", err);
        }
    })
async function listTask() {
  try {
    const response = await fetch(`http://localhost/facilita/api/tasks/${cafeID}`, {
      method: "GET",
      headers: { token: token },
    });

    const data = await response.json();

    if (data.type == "error") {
      toast.show(data.message);
      return;
    }

    const table = document.querySelector("tbody");
    table.innerHTML = "";

    data.data.forEach((task) => {
        
      const tr = document.createElement("tr");
      tr.innerHTML = `
       <td>
              <div class="task-info">
                <div>${task.description}</div>
              </div>

            </td>
            <td><div class="task-info">
                <div>${task.user_name} - ${task.user_email}</div>
              </div></td>
            <td><span class="stock-status status-low">${task.status}</span></td>

            <td class="actions-cell">
              <div class="action-icon view-icon" title="Visualizar"><i class="fas fa-eye"></i></div>
              <div class="action-icon edit-icon" title="Editar"><i class="fas fa-edit"></i></div>
              <div class="action-icon delete-icon" title="Excluir"><i class="fas fa-trash"></i></div>
            </td>
      `;
      table.appendChild(tr);

    });
  } catch (err) {
    console.error("Erro ao listar tarefas:", err);
  }
}

listTask()
