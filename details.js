document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector(".booking-form form");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const email = document.getElementById("email").value;
        const pickup = document.getElementById("pickup").value;
        const pickupTime = document.getElementById("pickup-time").value;
        const dropoff = document.getElementById("dropoff").value;
        const dropoffTime = document.getElementById("dropoff-time").value;
        const service = document.getElementById("selected-service").value;

        // ✅ Get selected car data from localStorage
        const carName = localStorage.getItem('selectedCar') || "Not specified";
        const carPrice = localStorage.getItem('selectedPrice') || "Not specified";

        const confirmationHTML = `
            <div class="confirmation-card">
                <h2>Booking Confirmed!</h2>
                <table class="confirmation-table">
                    <tr><td>Name:</td><td>${name}</td></tr>
                    <tr><td>Phone:</td><td>${phone}</td></tr>
                    <tr><td>Email:</td><td>${email}</td></tr>
                    <tr><td>Pick-up Location:</td><td>${pickup}</td></tr>
                    <tr><td>Pick-up Time:</td><td>${pickupTime}</td></tr>
                    <tr><td>Drop-off Location:</td><td>${dropoff}</td></tr>
                    <tr><td>Drop-off Time:</td><td>${dropoffTime}</td></tr>
                    <tr><td>Selected Car:</td><td>${carName}</td></tr>
                    <tr><td>Price:</td><td>${carPrice}</td></tr>
                    <tr><td>Service:</td><td>${service}</td></tr>
                </table>
                <a class="back-home" href="Gox.html">Back to Home</a>
            </div>
        `;

        form.innerHTML = confirmationHTML;
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});
