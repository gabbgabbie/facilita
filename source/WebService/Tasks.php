<?php

namespace Source\WebService;

use Source\Models\Task;
use SorFabioSantos\Uploader\Uploader;

class Tasks extends Api {

    public function listTasks(array $data) : void {
        $this->auth();

    if (!isset($data["cafe_id"])) {
        $this->call(400, "bad_request", "Cafe ID inválido", "error")->back();
        return;
    }
    if (!filter_var($data["cafe_id"], FILTER_VALIDATE_INT)) {
        $this->call(400, "bad_request", "Cafe ID inválido", "error")->back();
        return;
    }

    $cafe_id = (int)$data["cafe_id"];
    $task = new Task();
    $tasks = $task->findByCafe($cafe_id);

        $this->call(200, "success", "Tasks listados com sucesso", "success")->back($tasks);
    }

  public function listTasksByEmployee(array $data): void
{
    $this->auth();

    if (
        !isset($data["cafe_id"]) || 
        !isset($data["user_id"]) || 
        !filter_var($data["cafe_id"], FILTER_VALIDATE_INT) || 
        !filter_var($data["user_id"], FILTER_VALIDATE_INT)
    ) {
        $this->call(400, "bad_request", "IDs inválidos", "error")->back();
        return;
    }

    $cafe_id = (int)$data["cafe_id"];
    $user_id = (int)$data["user_id"];

    $task = new Task();
    $tasks = $task->findByEmployee($cafe_id, $user_id);

echo json_encode([
    "type" => "success",
    "message" => "Tarefas listadas com sucesso",
    "tasks" => $tasks
]);
return;
}


    public function createTask(array $data) {

        $this->auth();

        if(in_array("", $data)){
            $this->call(400, "bad_request", "Dados inválidos", "error")->back();
            return;
        }

        $task = new Task(     
            null,
            $data["description"],
            $data["status"] ?? "Pendente",
            $data["user_id"],
            $data["cafe_id"]);

        if(!$task->insert()){
            $this->call(500, "internal_server_error", $task->getErrorMessage(), "error")->back();
            return;
        }

         $response = [
            "description" => $task->getDescription(),
            "status" => $task->getStatus(),
            "user_id" => $task->getUser_id(),
            "cafe_id" => $task->getCafe_id()
        ];

        $this->call(201, "created", "Produto criado com sucesso", "success")
            ->back($response);
    }

     public function deleteTask(array $data): void
    {
        $this->auth();
        if (!isset($data["id"]) || !filter_var($data["id"], FILTER_VALIDATE_INT)) {
            $this->call(400, "bad_request", "ID inválido", "error")->back();
            return;
        }

        $task = new Task();
        if (!$task->deleteTask((int) $data["id"])) {
            $this->call(500, "internal_server_error", "Erro ao excluir tarefa", "error")->back();
            return;
        }

        $this->call(200, "success", "Tarefa excluída com sucesso", "success")->back();
    }
}