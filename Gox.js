// Show the dropdown when the search box is clicked
function showDropdown() {
    document.getElementById("dropdown").style.display = "block";
}

// Hide dropdown when clicking outside
document.addEventListener("click", function(event) {
    let searchBox = document.getElementById("searchInput");
    let dropdown = document.getElementById("dropdown");

    if (!searchBox.contains(event.target) && !dropdown.contains(event.target)) {
        dropdown.style.display = "none";
    }
});

// Filter dropdown options as the user types
function filterOptions() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let options = document.querySelectorAll(".search-dropdown li");

    options.forEach(option => {
        if (option.innerText.toLowerCase().includes(input)) {
            option.style.display = "block";
        } else {
            option.style.display = "none";
        }
    });
}

// Navigate to the selected page when an option is clicked
function navigateTo(page) {
    window.location.href = page; // Redirect to the selected page
}

// Handle Enter key for search
document.getElementById("searchInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        
        let searchValue = this.value.toLowerCase();
        let pageMap = {
            "services": "services.html",
            "compact executive cars": "compact-executive.html",
            "executive mid-size luxury": "executive-mid-size.html",
            "luxury saloon": "luxury-saloon.html",
            "ultra luxury": "ultra-luxury.html",
            "grand tourer": "grand-tourer.html",
            "luxury suv": "luxury-suv.html"
        };

        if (pageMap[searchValue]) {
            window.location.href = pageMap[searchValue];
        } else {
            alert("Page not found!"); // Show message if input is invalid
        }
    }
});
