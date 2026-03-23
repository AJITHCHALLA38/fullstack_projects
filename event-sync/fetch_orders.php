<?php
include 'db.php';

$data = [];

// Fetch Orders
$result = $conn->query("SELECT * FROM orders ORDER BY id DESC");
$orders = [];

while($row = $result->fetch_assoc()) {
    $orders[] = $row;
}

// Count Statistics
$total = $conn->query("SELECT COUNT(*) as count FROM orders")->fetch_assoc()['count'];
$pending = $conn->query("SELECT COUNT(*) as count FROM orders WHERE status='Pending'")->fetch_assoc()['count'];
$shipped = $conn->query("SELECT COUNT(*) as count FROM orders WHERE status='Shipped'")->fetch_assoc()['count'];
$delivered = $conn->query("SELECT COUNT(*) as count FROM orders WHERE status='Delivered'")->fetch_assoc()['count'];

$data['orders'] = $orders;
$data['stats'] = [
    'total' => $total,
    'pending' => $pending,
    'shipped' => $shipped,
    'delivered' => $delivered
];

echo json_encode($data);
?>