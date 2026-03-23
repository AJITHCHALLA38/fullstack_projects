function createOrder() {
    let customer = document.getElementById("customer").value;
    let product = document.getElementById("product").value;

    fetch("create_order.php", {
        method: "POST",
        headers: {"Content-Type": "application/x-www-form-urlencoded"},
        body: "customer=" + customer + "&product=" + product
    })
    .then(res => res.text())
    .then(data => {
        alert("Order Created!");
        loadOrders();
    });
}

function loadOrders() {
    fetch("fetch_orders.php")
    .then(res => res.text())
    .then(data => {
        document.getElementById("orders").innerHTML = data;
    });
}

setInterval(loadOrders, 3000);
loadOrders();