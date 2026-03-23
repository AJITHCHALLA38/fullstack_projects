<?php
$conn = new mysqli("localhost", "root", "", "event_sync",3307);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>