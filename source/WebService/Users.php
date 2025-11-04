<?php

namespace Source\WebService;

use SorFabioSantos\Uploader\Uploader;
use Source\Models\User;
use Source\Core\JWTToken;
use Source\Utils\Emailer;

class Users extends Api
{
    public function listUsers (): void {
        $users = new User();
        //var_dump($users->findAll());
        $this->call(200, "success", "Lista de usuários", "success")->back($users->findAll());
    }

    public function listEmployees(array $data): void {
        $this->auth();

        if(!isset($data["cafe_id"])) {
            $this->call(400, "bad_request", "Cafe ID inválido", "error")->back();
            return;
        }

        if(!filter_var($data["cafe_id"], FILTER_VALIDATE_INT)) {
            $this->call(400, "bad_request", "Cafe ID inválido", "error")->back();
            return;
        }

        $cafe_id = $data["cafe_id"];

        $user = new User();
        $employees = $user->findEmployees((int)$cafe_id);

        if (empty($employees)) {
            $this->call(200, "success", "Nenhum funcionário encontrado", "error")->back();
            return;
        }

        $this->call(200, "success", "Funcionários encontrados com sucesso", "success")->back($employees);
    }

    public function listUserById (array $data): void {

        if(!isset($data["id"])) {
            $this->call(400, "bad_request", "ID inválido", "error")->back();
            return;
        }

        if(!filter_var($data["id"], FILTER_VALIDATE_INT)) {
            $this->call(400, "bad_request", "ID inválido", "error")->back();
            return;
        }

        $user = new User();
        if(!$user->findById($data["id"])){
            $this->call(200, "success", "Usuário não encontrado", "error")->back();
            return;
        }

        $response = [
            "id" => $user->getId(),
            "name" => $user->getName(),
            "email" => $user->getEmail(),
            "role" => $user->getRole(),
            "phone" => $user->getPhone(),
            "cafe_id" => $user->getCafeId()
        ];
        $this->call(200, "success", "Encontrado com sucesso", "success")->back($response);
    }

    public function createUser(array $data) {
        if (empty($data["name"]) || empty($data["email"]) || empty($data["password"]) || empty($data["phone"]) || empty($data["confirm-password"])) {
            $this->call(400, "bad_request", "Preencha todos os dados", "error")->back();
            return;
        }

        if (!filter_var($data["email"], FILTER_VALIDATE_EMAIL)) {
            $this->call(400, "bad_request", "Email inválido", "error")->back();
            return;
        }
        
        if ($data["password"] !== $data["confirm-password"]) {
            $this->call(400, "bad_request", "As senhas não coincidem", "error")->back();
            return;
        }

        $userCheck = new User();
        if ($userCheck->findByEmail($data["email"])) {
            $this->call(400, "bad_request", "Esse email já está cadastrado", "error")->back();
            return;
        }

        if ($userCheck->findByPhone($data["phone"])) {
            $this->call(400, "bad_request", "Esse número de telefone já está cadastrado", "error")->back();
            return;
        }

        $cafeId = $data["cafe_id"] ?? null;
        $user = new User(
            null,
            $data["name"],
            $data["email"],
            $data["password"],
            $data["phone"],
            $data["photo"] ?? "https://upload.wikimedia.org/wikipedia/commons/0/03/Twitter_default_profile_400x400.png",
            $data["role"],
            null,
            null,
            false,
            $cafeId
        );

        if (!$user->insert()) {
            $this->call(500, "internal_server_error", $user->getErrorMessage(), "error")->back();
            return;
        }

        $emailer = new Emailer();
        $sent = $emailer->sendWelcomeEmail($user->getEmail(), $user->getName(), $user->getRole());
        if (!$sent) {
            error_log("Falha ao enviar e-mail para " . $user->getEmail());
        }

        $response = [
            "name" => $user->getName(),
            "email" => $user->getEmail(),
            "role" => $user->getRole(),
            "phone" => $user->getPhone(),
            "cafe_id" => $user->getCafeId()
        ];

        $this->call(201, "created", "Cadastro realizado com sucesso!", "success")->back($response);
    }

    public function createEmployee(array $data) {
        $this->auth();
        if (empty($data["name"]) || empty($data["email"]) || empty($data["password"]) || empty($data["phone"]) || empty($data["confirm-password"])) {
            $this->call(400, "bad_request", "Preencha todos os dados", "error")->back();
            return;
        }

        if (!filter_var($data["email"], FILTER_VALIDATE_EMAIL)) {
            $this->call(400, "bad_request", "Email inválido", "error")->back();
            return;
        }
        
        if ($data["password"] !== $data["confirm-password"]) {
            $this->call(400, "bad_request", "As senhas não coincidem", "error")->back();
            return;
        }

        $userCheck = new User();
        if ($userCheck->findByEmail($data["email"])) {
            $this->call(400, "bad_request", "Esse email já está cadastrado", "error")->back();
            return;
        }

        if ($userCheck->findByPhone($data["phone"])) {
            $this->call(400, "bad_request", "Esse número de telefone já está cadastrado", "error")->back();
            return;
        }

        $cafeId = $data["cafe_id"] ?? null;
        $user = new User(
            null,
            $data["name"],
            $data["email"],
            $data["password"],
            $data["phone"],
            $data["photo"] ?? "https://upload.wikimedia.org/wikipedia/commons/0/03/Twitter_default_profile_400x400.png",
            $data["role"],
            null,
            null,
            false,
            $cafeId
        );

        if (!$user->insert()) {
            $this->call(500, "internal_server_error", $user->getErrorMessage(), "error")->back();
            return;
        }

        $emailer = new Emailer();
        $sent = $emailer->sendWelcomeEmail($user->getEmail(), $user->getName(), $user->getRole());

        if (!$sent) {
            error_log("Falha ao enviar e-mail para " . $user->getEmail());
        }
        
        $response = [
            "name" => $user->getName(),
            "email" => $user->getEmail(),
            "role" => $user->getRole(),
            "phone" => $user->getPhone(),
            "cafe_id" => $user->getCafeId()
        ];
        
        $this->call(201, "created", "Funcionario adicionado com sucesso!", "success")->back($response);
    }
    
    public function login(array $data): void {

        if (empty($data["email"]) || empty($data["password"])) {
            $data["email"] = $_GET["email"] ?? null;
            $data["password"] = $_GET["password"] ?? null;
        }

        $user = new User();

        if(!$user->findByEmail($data["email"])){
            $this->call(401, "unauthorized", "Usuário não encontrado", "error")->back();
            return;
        }

        if(!password_verify($data["password"], $user->getPassword())){
            $this->call(401, "unauthorized", "Senha inválida", "error")->back();
            return;
        }

        $jwt = new JWTToken();
        $token = $jwt->create([
            "email" => $user->getEmail(),
            "name" => $user->getName(),
            "role" => $user->getRole()
        ]);

        $this->call(200, "success", "Login realizado com sucesso", "success")
            ->back([
                "token" => $token,
                "user" => [
                    "id" => $user->getId(),
                    "name" => $user->getName(),
                    "email" => $user->getEmail(),
                    "phone" => $user->getPhone(),
                    "photo" => $user->getPhoto(),
                    "role" => $user->getRole(),
                "cafe_id" => $user->getCafeId()
                ]
            ]);

    }
    
    public function updateUser(array $data): void {
        $this->auth();
        $user = new User();
        $user->findByEmail($this->userAuth->email);
        //var_dump($user);
        
        $user->setName($data["name"]);

        $userCheck = new User();
        if ($this->userAuth->email !== $data["email"]){
            if ($userCheck->findByEmail($data["email"]) && $userCheck->getId() !== $user->getId()) {
                $this->call(400, "bad_request", "Email indisponível", "error")->back();
                return;
            }
        }
        $user->setEmail($data["email"]);
        $user->setPhone($data["phone"]);

        if (!$user->update($data)) {
            $this->call(400, "bad_request", $user->getErrorMessage() ?? "Erro ao atualizar o usuário.", "error")->back();
            return; 
        }

        $userData = [
            "id" => $user->getId(),
            "name" => $user->getName(),
            "email" => $user->getEmail(),
            "phone" => $user->getPhone(),
            "photo" => $user->getPhoto(),
            "role" => $user->getRole(),
            "cafe_id" => $user->getCafeId()
        ];

        if ($data["email"] !== $this->userAuth->email) {
            echo json_encode([
                "type" => "success",
                "message" => "Dados atualizados com sucesso",
                "data" => $userData,
                "trocouEmail" => true
            ]);            
        } else {
            echo json_encode([
                "type" => "success",
                "message" => "Dados atualizados com sucesso",
                "data" => $userData,
                "trocouEmail" => false
            ]);           
        }


        //$this->call(200, "success", "Usuário atualizado com sucesso!", "success")->back();
    }

    public function updatePhoto(): void {
        $this->auth();

        if (empty($_FILES["photo"]["name"])) {
            $this->call(400, "bad_request", "Nenhuma foto enviada", "error")->back();
            return;
        }

        $photo = $_FILES["photo"];

        $upload = new Uploader();
        $path = $upload->Image($photo); 

        if (!$path) {
            $this->call(400, "bad_request", $upload->getMessage(), "error")->back();
            return;
        }

        $fileName = basename($path);

        $user = new User();
        if (!$user->findByEmail($this->userAuth->email)) {
            $this->call(404, "not_found", "Usuário não encontrado", "error")->back();
            return;
        }

        $user->setPhoto($fileName);
        if (!$user->updateById()) {
            $this->call(500, "internal_server_error", "Erro ao atualizar foto: " . $user->getErrorMessage(), "error")->back();
            return;
        }

        $imageUrl = $user->getPhoto();

        echo json_encode([
            'status' => 200,
            'type' => 'success',
            'message' => 'Foto atualizada com sucesso',
            'data' => [
                'photo' => $imageUrl
            ]
        ]);
        exit;
    }

    public function updatePassword(array $data = []): void {
        $this->auth();
        $user = new User();
        $user->findByEmail($this->userAuth->email);

        if (empty($data["oldPassword"]) || empty($data["newPassword"])) {
            $this->call(400, "bad_request", "Senhas não podem estar vazias", "error")->back();
            return;
        }

        if (!password_verify($data["oldPassword"], $user->getPassword())) {
            $this->call(401, "unauthorized", "Senha antiga incorreta", "error")->back();
            return;
        }

        if (password_verify($data["newPassword"], $user->getPassword())) {
            $this->call(400, "bad_request", "A nova senha não pode ser igual à antiga", "error")->back();
            return;
        }

        $user->setPassword(password_hash($data["newPassword"], PASSWORD_DEFAULT));

        if (!$user->updateById()) {
            $this->call(500, "internal_server_error", "Erro ao atualizar senha", "error")->back();
            return;
        }

        $this->call(200, "success", "Senha alterada com sucesso", "success")->back();
    }
    
    public function updateCafeId(array $data): void {
        $this->auth();
        $user = new User();
        $user->findByEmail($this->userAuth->email);
        
        $user->setCafeId($data["id"]);
        
        if (!$user->update($data)) {
            $this->call(400, "bad_request", $user->getErrorMessage() ?? "Erro ao atualizar o usuário.", "error")->back();
            return;
        }

        $userData = [
            "id" => $user->getId(),
            "name" => $user->getName(),
            "email" => $user->getEmail(),
            "phone" => $user->getPhone(),
            "photo" => $user->getPhoto(),
            "cafe_id" => $user->getCafeId()
        ];
        
        echo json_encode([
            "success" => true,
            "message" => "Cafe ID atualizado com sucesso",
            "data" => $userData
        ]);
    }

    
    public function deleteUser(array $data): void {
        $this->auth();

        if (empty($data['id']) || !filter_var($data['id'], FILTER_VALIDATE_INT)) {
            $this->call(400, "bad_request", "ID inválido", "error")->back();
            return;
        }

        $user = new User();
        if (!$user->deleteUser((int)$data['id'])) {
            $this->call(500, "internal_server_error", $user->getErrorMessage() ?? "Erro ao excluir usuário", "error")->back();
            return;
        }

        $this->call(200, "success", "Usuário excluído com sucesso", "success")->back();
    }


    public function sendVerificationCode(array $data): void {
        if (empty($data['email'])) {
            $this->call(400, "bad_request", "Informe o e-mail.", "error")->back();
            return;
        }

        $user = (new User())->findUserByEmail($data['email']);
        if (!$user) {
            $this->call(404, "not_found", "Usuário não encontrado.", "error")->back();
            return;
        }

        $code = random_int(100000, 999999);
        $expiresAt = date("Y-m-d H:i:s", strtotime("+30 minutes"));

        $user->setVerificationCode($code);
        $user->setCodeExpiresAt($expiresAt);
        $user->updateById();

        $emailer = new Emailer();
        $sent = $emailer->sendPasswordEmail($user->getEmail(), $user->getName(), $code);

        if ($sent) {
            $this->call(200, "success", "Código de verificação enviado para seu e-mail!", "success")->back();
        } else {
            $this->call(500, "internal_server_error", "Falha ao enviar o e-mail.", "error")->back();
        }
    }

    public function verifyPasswordCode(array $data): void {
        if (empty($data["email"]) || empty($data["code"])) {
            $this->call(400, "bad_request", "E-mail e código são obrigatórios", "error")->back();
            return;
        }

        $user = new User();
        if (!$user->findByEmail($data["email"])) {
            $this->call(404, "not_found", "Usuário não encontrado", "error")->back();
            return;
        }

        if ($user->validateVerificationCode($data["code"])) {
            $jwt = new JWTToken();
            $token = $jwt->create([
                "email" => $user->getEmail(),
                "name" => $user->getName(),
                "role" => $user->getRole(),
                "exp" => time() + 1800
            ]);

            $this->call(200, "success", "Código válido!", "success")->back([
                "token" => $token,
                "user" => [
                        "id" => $user->getId(),
                        "email" => $user->getEmail(),
                        "cafe_id" => $user->getCafeId()
                    ]
            ]);    } else {
            $this->call(400, "bad_request", "Código inválido ou expirado.", "error")->back();
        }
    }

    public function resetPassword(array $data): void {
        $this->auth();
        if (!isset($data["password"])) {
            $this->call(400, "bad_request", "Preencha o campo da senha", "error")->back();
            return;
        }

        if (!isset($data["confirm-password"])) {
            $this->call(400, "bad_request", "Confirme sua senha", "error")->back();
            return;
        }

        if ($data["password"] !== $data["confirm-password"]) {
            $this->call(400, "bad_request", "As senhas não coincidem", "error")->back();
            return;
        }
        $user = new User();
        $user->findByEmail($this->userAuth->email);
        $user->setPassword(password_hash($data["password"], PASSWORD_DEFAULT));
        $user->updateById();

        
        if (!$user->updateById()) {
            $this->call(500, "internal_server_error", "Erro ao atualizar senha", "error")->back();
            return;
        }

        $this->call(200, "success", "Senha alterada com sucesso!", "success")->back();
    }


}

