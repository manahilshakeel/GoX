// Initialize dummy data if not present
if (!localStorage.getItem("inventory")) {
    const dummyCars = [
        { id: 1, name: "Audi A6", price: "12000" },
        { id: 2, name: "BMW X5", price: "15000" },
        { id: 3, name: "Mercedes C-Class", price: "13000" }
    ];
    localStorage.setItem("inventory", JSON.stringify(dummyCars));
}

function loadInventory() {
    const tableBody = document.querySelector("#inventoryTable tbody");
    tableBody.innerHTML = "";

    const inventory = JSON.parse(localStorage.getItem("inventory")) || [];

    inventory.forEach((car, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${car.id}</td>
            <td>${car.name}</td>
            <td>${car.price}</td>
            <td><button onclick="deleteCar(${car.id})">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });
}

function addCar() {
    const name = document.getElementById("carName").value.trim();
    const price = document.getElementById("carPrice").value.trim();
    if (!name || !price) return alert("Please fill all fields");

    const inventory = JSON.parse(localStorage.getItem("inventory")) || [];
    const newId = inventory.length ? inventory[inventory.length - 1].id + 1 : 1;

    inventory.push({ id: newId, name, price });
    localStorage.setItem("inventory", JSON.stringify(inventory));

    document.getElementById("carName").value = "";
    document.getElementById("carPrice").value = "";

    loadInventory();
}

function deleteCar(id) {
    let inventory = JSON.parse(localStorage.getItem("inventory")) || [];
    inventory = inventory.filter(car => car.id !== id);
    localStorage.setItem("inventory", JSON.stringify(inventory));
    loadInventory();
}

window.onload = loadInventory;
