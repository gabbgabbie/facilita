<?php

namespace Source\Models;

use Source\Core\Connect;
use Source\Core\Model;
use PDO;

class Photo extends Model {
    protected $id;
    protected $product_id;
    protected $photo;

public function __construct(
        int $id = null,
        int $product_id = null,
        string $photo = null
    )
    {
        $this->table = "photos";
        $this->id = $id;
        $this->product_id = $product_id;
        $this->photo = $photo;
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function setId(?int $id): void
    {
        $this->id = $id;
    }

    public function getProductId(): ?int
    {
        return $this->product_id;
    }

    public function setProductId(?int $product_id): void
    {
        $this->product_id = $product_id;
    }

    public function getPhoto(): ?string
    {
        return $this->photo;
    }

    public function setPhoto(?string $photo): void
    {
        $this->photo = $photo;
    }

    public function save(): bool
    {
        $data = [
            "product_id" => $this->product_id,
            "photo" => $this->photo
        ];
        return $this->insert($data);
    }
    
    public function findByProduct(int $productId): array
{
    $sql = "SELECT id, product_id, photo FROM photos WHERE product_id = :product_id";
    $stmt = Connect::getInstance()->prepare($sql);
    $stmt->execute(['product_id' => $productId]);
    return $stmt->fetchAll(\PDO::FETCH_ASSOC);
}


}