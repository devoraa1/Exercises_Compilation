<?php
class ProductInventory {
    private $purchaseItem;
    private $unitPrice;
    private $orderQuantity;

    public function setDetails($purchaseItem, $unitPrice, $orderQuantity) {
        $this->purchaseItem = $purchaseItem;
        $this->unitPrice = $unitPrice;
        $this->orderQuantity = $orderQuantity;
    }

    public function getDetails() {
        return "Purchase Item: " . $this->purchaseItem . "<br>Unit Price: " . $this->unitPrice . "<br>Order Quantity: " . $this->orderQuantity;
    }

    public function calculateTotal() {
        return $this->unitPrice * $this->orderQuantity;
    }
}

if (isset($_POST['submit'])) {
    $product = new ProductInventory();
    $product->setDetails($_POST['purchaseItem'], $_POST['unitPrice'], $_POST['orderQuantity']);

    echo "<h2>Product Details:</h2>";
    echo $product->getDetails() . "<br>";
    echo "Total Cost: " . $product->calculateTotal();
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Product Inventory Form</title>
    <style>
        body {
            font-family: Arial, sans-serif;
        }
        .container {
            width: 50%;
            margin: 40px auto;
             padding: 20px;
            border: 1px solid #ccc;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }

        table {
            width: 100%;
        }

        th, td {
            padding: 10px;
            text-align: left;
        }

        input[type="text"] {
            width: 90%;
            height: 40px;
            padding: 10px;
            border: 1px solid #ccc;
        }

        input[type="submit"] {
            width: 100%;
            height: 40px;
            color: #ece8e8ff;
            background-color: #c23c14;
            border: none;
            padding: 10px;
            border-radius: 5px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>Product Inventory Form</h2>
        <form method="POST" action="<?php echo $_SERVER['PHP_SELF']; ?>">
            <table>
                <tr>
                    <th>Purchase Item:</th>
                    <td><input type="text" name="purchaseItem"></td>
                </tr>
                <tr>
                    <th>Unit Price:</th>
                    <td><input type="text" name="unitPrice"></td>
                </tr>
                <tr>
                    <th>Order Quantity:</th>
                    <td><input type="text" name="orderQuantity"></td>
                </tr>
                <tr>
                    <td colspan="2"><input type="submit" value="Submit" name="submit"></td>
                </tr>
            </table>
        </form>
    </div>
</body>
</html>