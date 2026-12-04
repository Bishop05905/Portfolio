let items = [];
let total = 0;

function addItem(name, price) {
    items.push(name);
    total = total + price;

    document.querySelector(".cart").innerHTML = "";

    for (let i = 0; i < items.length; i++) {
        document.querySelector(".cart").innerHTML +=
            "<li>" + items[i] + "</li>";
    }

    document.querySelector(".total").textContent = total;
    document.querySelector(".message").textContent = "";
}

function budget() {
    if (total < 50) {
        document.querySelector(".message").textContent = "Small budget";
    }
    else if (total <= 100) {
        document.querySelector(".message").textContent = "Moderate spending";
    }
    else {
        document.querySelector(".message").textContent = "Review your budget";
    }
}

function resetCart() {
    items = [];
    total = 0;

    document.querySelector(".cart").innerHTML = "";
    document.querySelector(".total").textContent = 0;
    document.querySelector(".message").textContent = "";
}