<?php

namespace Source\Models;

use Source\Core\Connect;
use Source\Core\Model;
use PDO;

class Product extends Model {
    protected $id;
    protected $name;
    protected $unit;
    protected $stock_quantity;
    protected $stock_min;
    protected $cafe_id;
    protected $category_id;

     public function __construct(
        int $id = null,
        string $name = null,
        int $unit = null,
        int $stock_quantity = null,
        int $stock_min = null,
        int $cafe_id = null,
        int $category_id = null
    )
    {
        $this->table = "products";
        $this->id = $id;
        $this->name = $name;
        $this->unit = $unit;
        $this->stock_quantity = $stock_quantity;
        $this->stock_min = $stock_min;        
        $this->cafe_id = $cafe_id;
        $this->category_id = $category_id;
    }

    
    public function getId(): ?int
    {
        return $this->id;
    }

    public function setId(?int $id): void
    {
        $this->id = $id;
    }


    public function getName(): ?string
    {
        return $this->name;
    }

    public function setName(?string $name): void
    {
        $this->name = $name;
    }

    
    public function getUnit(): ?int
    {
        return $this->unit;
    }

    public function setUnit(?int $unit): void
    {
        $this->unit = $unit;
    }

    public function getStockQuantity(): ?int
    {
        return $this->stock_quantity;
    }

    public function setStockQuantity(?int $stock_quantity): void
    {
        $this->stock_quantity = $stock_quantity;
    }

    public function getCafeId(): ?int
    {
        return $this->cafe_id;
    }

    public function setCafeId(?int $cafe_id): void
    {
        $this->cafe_id = $cafe_id;
    }

    public function getCategory_id()
    {
        return $this->category_id;
    }

    public function setCategory_id($category_id)
    {
        $this->category_id = $category_id;
    }

    public function getStockMin()
    {
        return $this->stock_min;
    }

    public function setStockMin($stock_min)
    {
        $this->stock_min = $stock_min;
       }

    public function findByCafe(int $cafe_id): array
{
    $sql = "SELECT p.*, c.name AS category_name 
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            WHERE p.cafe_id = :cafe_id
            ORDER BY p.name ASC";

    $stmt = Connect::getInstance()->prepare($sql);
    $stmt->execute(['cafe_id' => $cafe_id]);

    return $stmt->fetchAll(PDO::FETCH_ASSOC);
}

}