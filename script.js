let orders = [];

function addOrder() {

    let food = document.getElementById("food").value;
    let price = document.getElementById("price").value;
    let qty = document.getElementById("qty").value;
    let msg = document.getElementById("msg");

    if (food == "" || price == "" || qty == "") {
        msg.innerHTML = "Please fill all fields";
        msg.className = "error";
        return;
    }

    orders.push({ food, price, qty });

    msg.innerHTML = "Order Added!";
    msg.className = "success";

    showOrders();
}

function showOrders() {

    let list = document.getElementById("list");
    list.innerHTML = "";

    let total = 0;

    orders.forEach(o => {
        let cost = o.price * o.qty;
        list.innerHTML += "<li>" + o.food + " - $" + cost + "</li>";
        total += cost;
    });

    document.getElementById("total").innerHTML = total;
}