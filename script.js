
// 1. Global Variables

var donations = [];
var dataLoaded = false;


// 2. Load Donations

function loadDonations() {

    var savedData = localStorage.getItem("donations");

    if (savedData !== null) {

        donations = JSON.parse(savedData);

        dataLoaded = true;

        updatePages();

    } else {

        var xhr = new XMLHttpRequest();

        xhr.open("GET", "donations.json", true);

        xhr.onreadystatechange = function () {

            if (xhr.readyState === 4) {

                if (xhr.status === 200) {

                    donations = JSON.parse(xhr.responseText);

                    dataLoaded = true;

                    saveDonations();

                    updatePages();

                } else {

                    alert("Unable to load donations.");
                }
            }
        };

        xhr.send();
    }
}


// 3. Save Donations

function saveDonations() {

    localStorage.setItem("donations", JSON.stringify(donations));
}


// 4. Update Pages

function updatePages() {

    displayDonations();

    displayStatistics();

    displayRequests();
}


// 5. Display Donations

function displayDonations() {

    var container = document.getElementById("donationsContainer");

    if (container === null || dataLoaded === false) {

        return;
    }

    var search = document.getElementById("searchInput").value.toLowerCase();

    var category = document.getElementById("categoryFilter").value;

    container.innerHTML = "";

    var count = 0;

    for (var i = 0; i < donations.length; i++) {

        var food = donations[i];

        var matchesSearch = food.foodName.toLowerCase().includes(search);

        var matchesCategory = category === "All" ||
                              food.category === category;

        if (matchesSearch && matchesCategory && food.available) {

            var card = document.createElement("div");

            card.className = "card";

            card.innerHTML =
                '<img alt="Food">' +
                '<div class="card-content">' +
                '<span class="food-category"></span>' +
                '<h3 class="food-name"></h3>' +
                '<p class="donor-name"></p>' +
                '<hr>' +
                '<p class="food-quantity"></p>' +
                '<p class="food-location"></p>' +
                '<p class="food-phone"></p>' +
                '<button onclick="requestFood(' + food.id + ')">' +
                'Request Food</button>' +
                '</div>';

            card.querySelector("img").src = food.image;

            card.querySelector(".food-category").textContent =
                food.category;

            card.querySelector(".food-name").textContent =
                food.foodName;

            card.querySelector(".donor-name").textContent =
                "Donor: " + food.donorName;

            card.querySelector(".food-quantity").textContent =
                "Quantity: " + food.quantity + " portions";

            card.querySelector(".food-location").textContent =
                "Location: " + food.location;

            card.querySelector(".food-phone").textContent =
                "Phone: " + food.phone;

            container.appendChild(card);

            count++;
        }
    }

    document.getElementById("donationCount").textContent =
        count + " donations available";

    if (count === 0) {

        container.innerHTML =
            '<div class="empty-message">' +
            '<h3>No donations found.</h3>' +
            '<p>Try searching for another food or category.</p>' +
            '</div>';
    }
}


// 6. Add Donation

function addDonation() {

    var donorName = document.getElementById("donorName").value.trim();

    var foodName = document.getElementById("foodName").value.trim();

    var category = document.getElementById("category").value;

    var quantity = document.getElementById("quantity").value.trim();

    var location = document.getElementById("location").value.trim();

    var phone = document.getElementById("phone").value.trim();

    var message = document.getElementById("message");


    if (donorName === "" || foodName === "" ||
        category === "" || quantity === "" ||
        location === "" || phone === "") {

        message.textContent = "Please fill in all fields.";

        message.style.color = "red";

        return false;
    }


    if (isNaN(quantity) || Number(quantity) <= 0 ||
        Number(quantity) % 1 !== 0) {

        message.textContent = "Please enter a valid quantity.";

        message.style.color = "red";

        return false;
    }


    var phonePattern = /^01[0125][0-9]{8}$/;

    if (!phonePattern.test(phone)) {

        message.textContent = "Please enter a valid Egyptian phone number.";

        message.style.color = "red";

        return false;
    }


    if (dataLoaded === false) {

        message.textContent = "Please wait for the data to load.";

        message.style.color = "red";

        return false;
    }


    var image = "";

    if (category === "Bakery") {

        image = "images/bread.jpg";

    } else if (category === "Meals") {

        image = "images/meals.jpg";

    } else if (category === "Fruits") {

        image = "images/fruits.jpg";

    } else {

        image = "images/vegetables.jpg";
    }


    var newDonation = {

        id: new Date().getTime(),

        donorName: donorName,

        foodName: foodName,

        category: category,

        quantity: Number(quantity),

        location: location,

        phone: phone,

        image: image,

        available: true
    };


    donations.push(newDonation);

    saveDonations();

    message.textContent = "Donation added successfully!";

    message.style.color = "green";

    document.getElementById("donationForm").reset();


    setTimeout(function () {

        window.location.href = "donations.html";

    }, 1500);


    return false;
}


// 7. Request Food

function requestFood(id) {

    var answer = confirm("Do you want to request this food?");

    if (answer === false) {

        return;
    }

    for (var i = 0; i < donations.length; i++) {

        if (donations[i].id === id && donations[i].available) {

            donations[i].available = false;

            saveDonations();


            var requests = sessionStorage.getItem("requests");

            if (requests === null) {

                requests = 0;
            }

            requests = Number(requests) + 1;

            sessionStorage.setItem("requests", requests);


            alert("Food requested successfully!\n" +
                  "You can view your request in My Requests.\n" +
                  "Requests made this session: " + requests);

            break;
        }
    }

    updatePages();
}


// 8. Donation Statistics

function displayStatistics() {

    var totalDonations = document.getElementById("totalDonations");

    if (totalDonations === null || dataLoaded === false) {

        return;
    }

    var availableCount = 0;

    var portionsCount = 0;

    var requestedCount = 0;


    for (var i = 0; i < donations.length; i++) {

        if (donations[i].available === true) {

            availableCount++;

            portionsCount = portionsCount + donations[i].quantity;

        } else {

            requestedCount++;
        }
    }


    totalDonations.textContent = availableCount;

    document.getElementById("totalPortions").textContent =
        portionsCount;

    document.getElementById("totalRequests").textContent =
        requestedCount;
}


// 9. Display Request History

function displayRequests() {

    var container = document.getElementById("requestsContainer");

    if (container === null || dataLoaded === false) {

        return;
    }

    container.innerHTML = "";

    var count = 0;


    for (var i = 0; i < donations.length; i++) {

        var food = donations[i];

        if (food.available === false) {

            var card = document.createElement("div");

            card.className = "request-card";

            card.innerHTML =
                '<img alt="Requested Food">' +
                '<div class="request-content">' +
                '<span class="request-status">Requested</span>' +
                '<h3 class="food-name"></h3>' +
                '<p class="donor-name"></p>' +
                '<p class="food-quantity"></p>' +
                '<p class="food-location"></p>' +
                '<p class="food-phone"></p>' +
                '</div>' +
                '<button class="cancel-btn" ' +
                'onclick="cancelRequest(' + food.id + ')">' +
                'Cancel Request</button>';

            card.querySelector("img").src = food.image;

            card.querySelector(".food-name").textContent =
                food.foodName;

            card.querySelector(".donor-name").textContent =
                "Donor: " + food.donorName;

            card.querySelector(".food-quantity").textContent =
                "Quantity: " + food.quantity + " portions";

            card.querySelector(".food-location").textContent =
                "Location: " + food.location;

            card.querySelector(".food-phone").textContent =
                "Phone: " + food.phone;

            container.appendChild(card);

            count++;
        }
    }


    document.getElementById("requestCount").textContent =
        count + " active requests";


    if (count === 0) {

        container.innerHTML =
            '<div class="empty-message">' +
            '<h3>No active requests.</h3>' +
            '<p>Your requested donations will appear here.</p>' +
            '</div>';
    }
}


// 10. Cancel Request

function cancelRequest(id) {

    var answer = confirm("Do you want to cancel this request?");

    if (answer === false) {

        return;
    }


    for (var i = 0; i < donations.length; i++) {

        if (donations[i].id === id &&
            donations[i].available === false) {

            donations[i].available = true;

            saveDonations();

            alert("Request cancelled successfully!");

            break;
        }
    }

    updatePages();
}


// 11. Run When Page Loads

window.onload = function () {

    loadDonations();
};
