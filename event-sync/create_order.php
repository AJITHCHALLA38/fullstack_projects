<?php
include 'db.php';

$customer = $_POST['customer'];
$product = $_POST['product'];

$sql = "INSERT INTO orders (customer_name, product_name)
        VALUES ('$customer', '$product')";

$conn->query($sql);

echo "Success";
?>