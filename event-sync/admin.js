function loadAdminOrders() {
    fetch("fetch_orders.php")
    .then(res => res.text())
    .then(data => {
        document.getElementById("adminOrders").innerHTML = data;
    });
}

function updateStatus() {
    let id = document.getElementById("orderId").value;
    let status = document.getElementById("newStatus").value;

    fetch("update_status.php", {
        method: "POST",
        headers: {"Content-Type": "application/x-www-form-urlencoded"},
        body: "id=" + id + "&status=" + status
    })
    .then(res => res.text())
    .then(data => {
        document.getElementById("message").innerText = "Updated successfully!";
        loadAdminOrders();
    });
}

setInterval(loadAdminOrders, 3000);
loadAdminOrders();