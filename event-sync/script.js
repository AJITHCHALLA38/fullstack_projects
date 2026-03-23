// =============================
// CREATE ORDER
// =============================
function createOrder() {
    let customer = document.getElementById("customer").value;
    let product = document.getElementById("product").value;

    if(customer === "" || product === "") {
        alert("Please fill all fields");
        return;
    }

    fetch("create_order.php", {
        method: "POST",
        headers: {"Content-Type": "application/x-www-form-urlencoded"},
        body: "customer=" + encodeURIComponent(customer) + 
              "&product=" + encodeURIComponent(product)
    })
    .then(res => res.text())
    .then(() => {
        document.getElementById("customer").value = "";
        document.getElementById("product").value = "";
        loadOrders();
    });
}


// =============================
// LOAD ORDERS + STATS
// =============================
function loadOrders() {
    fetch("fetch_orders.php")
    .then(res => res.json())
    .then(data => {

        let orders = data.orders;
        let stats = data.stats;

        // 🔹 Update Statistics
        document.getElementById("totalCount").innerText = stats.total;
        document.getElementById("pendingCount").innerText = stats.pending;
        document.getElementById("shippedCount").innerText = stats.shipped;
        document.getElementById("deliveredCount").innerText = stats.delivered;

        // 🔹 Update User Dashboard
        let userHTML = "";
        orders.forEach(order => {
            userHTML += `
                <p>
                    <b>${order.customer_name}</b> - 
                    ${order.product_name} - 
                    Status: <b>${order.status}</b>
                </p>
            `;
        });
        document.getElementById("orders").innerHTML = userHTML;

        // 🔹 Update Admin Table
        let adminHTML = "";
        orders.forEach(order => {
            adminHTML += `
                <tr>
                    <td>${order.id}</td>
                    <td>${order.customer_name}</td>
                    <td>${order.product_name}</td>
                    <td>
                        <select onchange="updateStatus(${order.id}, this.value)">
                            <option value="Pending" ${order.status=="Pending"?"selected":""}>Pending</option>
                            <option value="Shipped" ${order.status=="Shipped"?"selected":""}>Shipped</option>
                            <option value="Delivered" ${order.status=="Delivered"?"selected":""}>Delivered</option>
                        </select>
                    </td>
                </tr>
            `;
        });
        document.getElementById("adminOrders").innerHTML = adminHTML;
    });
}


// =============================
// UPDATE STATUS
// =============================
function updateStatus(id, status) {

    fetch("update_status.php", {
        method: "POST",
        headers: {"Content-Type": "application/x-www-form-urlencoded"},
        body: "id=" + id + "&status=" + status
    })
    .then(res => res.text())
    .then(() => {

        // Show success message
        let msg = document.getElementById("successMsg");
        msg.style.display = "block";

        setTimeout(() => {
            msg.style.display = "none";
        }, 2000);

        loadOrders();
    });
}


// =============================
// AUTO REFRESH (REAL-TIME SYNC)
// =============================
setInterval(loadOrders, 3000);
loadOrders();