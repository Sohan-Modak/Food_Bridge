
const donateForm = document.querySelector(".donate-form");
const foodContainer = document.getElementById("foodContainer");

donateForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const foodName = document.getElementById("foodName").value.trim();
    const quantity = document.getElementById("quantity").value.trim();
    const location = document.getElementById("location").value.trim();
    const pickupTime = document.getElementById("pickupTime").value;

    if (!foodName || !quantity || !location || !pickupTime) {
        alert("Please fill in all fields.");
        return;
    }

    const foodCard = document.createElement("div");
    foodCard.className = "food-card";

    const heading = document.createElement("h3");
    heading.textContent = "🍱 " + foodName;

    const quantityText = document.createElement("p");
    quantityText.textContent = "Quantity: " + quantity;

    const locationText = document.createElement("p");
    locationText.textContent = "Location: " + location;

    const timeText = document.createElement("p");
    timeText.textContent = "Pickup Time: " + new Date(pickupTime).toLocaleString();

    const requestButton = document.createElement("button");
    requestButton.textContent = "Request Food";

    foodCard.appendChild(heading);
    foodCard.appendChild(quantityText);
    foodCard.appendChild(locationText);
    foodCard.appendChild(timeText);
    foodCard.appendChild(requestButton);

    foodContainer.appendChild(foodCard);

    alert("Food donation added successfully!");

    donateForm.reset();

});

foodContainer.addEventListener("click", function(event) {

    if (event.target.tagName === "BUTTON") {

        const foodCard = event.target.parentElement;
        const foodName = foodCard.querySelector("h3").textContent;

        const confirmation = confirm(
            "Do you want to request " + foodName + "?"
        );

        if (confirmation) {
            alert("Your food request has been submitted successfully!");
        }

    }

});
