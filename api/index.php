<?php

ob_start();

require  __DIR__ . "/../vendor/autoload.php";

// os headers abaixo são necessários para permitir o acesso a API por clientes externos ao domínio
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header('Access-Control-Allow-Credentials: true'); // Permitir credenciais

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

use CoffeeCode\Router\Router;

$route = new Router("http://localhost/facilita/api",":");

$route->namespace("Source\WebService");

/* USERS */

$route->group("/users");

$route->get("/login", "Users:login");

$route->get("/", "Users:listUsers");

$route->get("/employees/{cafe_id}", "Users:listEmployees");

$route->get("/id/{id}", "Users:listUserById");

$route->post("/add", "Users:createUser");

$route->post("/addEmployee", "Users:createEmployee");
$route->post("/update", "Users:updateUser");
$route->post("/update/employee", "Users:updateEmployee");
$route->post("/update/password", "Users:updatePassword");
$route->post("/photo", "Users:updatePhoto");
$route->post("/update/cafeid", "Users:updateCafeId");
$route->post("/code/send", "Users:sendVerificationCode");
$route->post("/code/verify-password", "Users:verifyPasswordCode");
$route->post("/password/reset", "Users:resetPassword");
$route->delete("/delete/id/{id}", "Users:deleteUser");


$route->group("null");

//cafes

$route->group("/cafes");
$route->get("/", "Cafes:listCafes");

$route->get("/id/{id}", "Cafes:listCafeById");

$route->post("/add", "Cafes:createCafe");

$route->post("/update", "Cafes:updateCafe");
$route->delete("/delete/id/{id}", "Cafes:deleteCafe");

//Products

$route->group("/products");
$route->get("/{cafe_id}", "Products:listProducts");

$route->get("/id/{id}", "Products:listProductById");

$route->post("/add", "Products:createProduct");
$route->post("/photos", "Products:uploadPhotos");
$route->post("/photos/list", "Products:listPhotos");

$route->put("/update", "Products:updateProduct");
$route->delete("/delete/id/{id}", "Products:deleteProduct");

//Categories

$route->group("/categories");
$route->get("/", "Categories:listCategories");

$route->get("/id/{id}", "Categories:listCategoryById");

$route->post("/add", "Categories:createCategory");

$route->put("/update", "Categories:updateCategory");
$route->delete("/delete/id/{id}", "Categories:deleteCategory");
$route->group("null");

//tasks
$route->group("/tasks");
$route->post("/add", "Tasks:createTask");
$route->get("/{cafe_id}", "Tasks:listTasks");
$route->get("/{cafe_id}/{user_id}", "Tasks:listTasksByEmployee");
$route->post("/update", "Tasks:updateTask");
$route->delete("/delete/id/{id}", "Tasks:deleteTask");


$route->dispatch();

/** ERROR REDIRECT */
if ($route->error()) {
    header('Content-Type: application/json; charset=UTF-8');
    http_response_code(404);

    echo json_encode([
        "code" => 404,
        "status" => "not_found",
        "message" => "URL não encontrada"
    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);

}

ob_end_flush();