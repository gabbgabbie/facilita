<?php

namespace Source\WebService;

use Source\Models\Product;
use SorFabioSantos\Uploader\Uploader;
use Source\Models\Photo;

class Products extends Api
{
    public function listProducts(array $data): void
{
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
    $productModel = new Product();
    $products = $productModel->findByCafe($cafe_id);

    if (empty($products)) {
        $this->call(200, "success", "Nenhum produto encontrado", "success")->back([]);
        return;
    }

    $this->call(200, "success", "Produtos listados com sucesso", "success")->back($products);
}


    public function createProduct(array $data)
    {
    $this->auth();

        // verifica se os dados estão preenchidos
        if(in_array("", $data)){
            $this->call(400, "bad_request", "Dados inválidos", "error")->back();
            return;
        }

        $product = new Product(
            null,
            $data["name"] ?? null,
            $data["unit"] ?? null,
            $data["stock_quantity"] ?? null,
            $data["stock_min"] ?? null,
            $data["cafe_id"] ?? null,
            $data["category_id"] ?? null
        );

        if(!$product->insert()){
            $this->call(500, "internal_server_error", $product->getErrorMessage(), "error")->back();
            return;
        }
        // montar $response com as informações necessárias para mostrar no front
        $response = [
            "name" => $product->getName(),
            "unit" => $product->getUnit(),
            "stock_min" => $product->getStockMin()
        ];

        $this->call(201, "created", "Produto criado com sucesso", "success")
            ->back($response);

    }

    public function listProductByID (array $data): void
    {

        if(!isset($data["id"])) {
            $this->call(400, "bad_request", "ID inválido", "error")->back();
            return;
        }

        if(!filter_var($data["id"], FILTER_VALIDATE_INT)) {
            $this->call(400, "bad_request", "ID inválido", "error")->back();
            return;
        }

        $product = new Product();
        if(!$product->findById($data["id"])){
            $this->call(200, "success", "Produto não encontrado", "error")->back();
            return;
        }
        $response = [
            "name" => $product->getName(),
            "unit" => $product->getUnit()
        ];
        $this->call(200, "success", "Encontrado com sucesso", "success")->back($response);
    }

    public function updateProduct (array $data): void
    {
            $this->auth();
        if(!isset($data["id"])) {
            $this->call(400, "bad_request", "ID inválido", "error")->back();
            return;
        }
        
        if(in_array("", $data)){
            $this->call(400, "bad_request", "Dados inválidos", "error")->back();
            return;
        }

        $product = new Product(
            $data["id"],
            $data["name"] ?? null,
            $data["unit"] ?? null,
            $data["stock_quantity"] ?? null,
            $data["stock_min"] ?? null
        
        );

        if(!$product->updateProduct()){
            $this->call(500, "internal_server_error", $product->getErrorMessage(), "error")->back();
            return;
        }
        // montar $response com as informações necessárias para mostrar no front
        $response = [
            "name" => $product->getName(),
            "unit" => $product->getUnit(),
            "stock_min" => $product->getStockMin()
        ];


        //var_dump($data);
        $this->call(200, "success", "Produto atualizado com sucesso", "success")
            ->back($data);
    }

    public function deleteProduct(array $data): void
{
    $this->auth();
    if (!isset($data['id']) || !filter_var($data['id'], FILTER_VALIDATE_INT)) {
        $this->call(400, "bad_request", "ID inválido", "error")->back();
        return;
    }

    $product = new Product();

    if (!$product->deleteById($data['id'])) {
        $this->call(500, "internal_server_error", "Erro ao excluir produto", "error")->back();
        return;
    }

    $this->call(200, "success", "Produto excluído com sucesso", "success")->back();
}

public function uploadPhotos(array $data): void
{
    $this->auth();

    if (empty($data["product_id"])) {
        $this->call(400, "bad_request", "ID do produto não enviado", "error")->back();
        return;
    }

    $productId = (int)$data["product_id"];

    if (empty($_FILES["photos"]["name"][0])) {
        $this->call(400, "bad_request", "Nenhuma foto enviada", "error")->back();
        return;
    }

    $photos = $_FILES["photos"];
    $upload = new Uploader();
    $savedPhotos = [];

    // percorre tds as imagens enviadas
    for ($i = 0; $i < count($photos["name"]); $i++) {
        $file = [
            "name" => $photos["name"][$i],
            "type" => $photos["type"][$i],
            "tmp_name" => $photos["tmp_name"][$i],
            "error" => $photos["error"][$i],
            "size" => $photos["size"][$i]
        ];

        $path = $upload->Image($file);
        if ($path) {
            $fileName = basename($path);

            // salva no banco
            $photoModel = new Photo();
            $photoModel->setProductId($productId);
            $photoModel->setPhoto($fileName);
            $photoModel->save();

            $savedPhotos[] = $fileName;
        }
    }

    $this->call(200, "success", "Fotos salvas c sucesso", "success")->back();

}

public function listPhotos(array $data): void
{
    $this->auth();

    if (empty($data["product_id"])) {
        $this->call(400, "bad_request", "Produto não enviado", "error")->back();
        return;
    }

    $productId = (int)$data["product_id"];
    $photosModel = new Photo();
    $photos = $photosModel->findByProduct($productId); 
    $this->call(200, "success", "Sucesso", "success")->back($photos);
}



}