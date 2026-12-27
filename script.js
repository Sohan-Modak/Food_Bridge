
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

             const status = document.createElement("p");
             status.textContent = "Status: Requested";
             status.className = "food-status";

             foodCard.appendChild(status);

             event.target.textContent = "Requested";
             event.target.disabled = true;

             alert("Your food request has been submitted successfully!");
            }

    }

});
const ngoForm = document.getElementById("ngoForm");

ngoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const ngoName = document.getElementById("ngoName").value.trim();
    const ngoEmail = document.getElementById("ngoEmail").value.trim();
    const ngoPhone = document.getElementById("ngoPhone").value.trim();
    const ngoLocation = document.getElementById("ngoLocation").value.trim();
    const ngoMessage = document.getElementById("ngoMessage").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

     if (!ngoName || !ngoEmail || !ngoPhone || !ngoLocation || !ngoMessage) {
         alert("Please fill in all required fields.");
         return;
        }

       if (!emailPattern.test(ngoEmail)) {
       alert("Please enter a valid email address.");
       return;
       }

      alert("NGO Registration submitted successfully!");

     ngoForm.reset();

 });

const volunteerForm = document.getElementById("volunteerForm");

volunteerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("volunteerName").value.trim();
    const email = document.getElementById("volunteerEmail").value.trim();
    const phone = document.getElementById("volunteerPhone").value.trim();
    const location = document.getElementById("volunteerLocation").value.trim();
    const reason = document.getElementById("volunteerReason").value.trim();

    if (!name || !email || !phone || !location || !reason) {
        alert("Please fill in all required fields.");
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

     if (!emailPattern.test(email)) {
       alert("Please enter a valid email address.");
       return;
    }

    alert("Thank you for volunteering with FoodBridge!");

    volunteerForm.reset();

});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Please fill in all fields.");
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

     if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert("Thank you for contacting FoodBridge!");

    contactForm.reset();

});

const donateSection = document.getElementById("donate");
const ngoSection = document.getElementById("ngo-registration");
const volunteerSection = document.getElementById("volunteer");
const contactSection = document.getElementById("contact");

const formSections = [
    donateSection,
    ngoSection,
    volunteerSection,
    contactSection
];

function openFormSection(id) {
    const target = document.getElementById(id);

    formSections.forEach(section => {
        section.hidden = section !== target;
    });

    target.scrollIntoView({ behavior: "smooth" });
}

document.querySelectorAll(
    'a[href="#donate"], a[href="#ngo-registration"], a[href="#volunteer"], a[href="#contact"]'
).forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        openFormSection(this.getAttribute("href").slice(1));
    });
});

formSections.forEach(section => {
    const closeButton = document.createElement("button");

    closeButton.type = "button";
    closeButton.textContent = "Close ✕";
    closeButton.className = "form-close-btn";

    section.insertBefore(closeButton, section.firstChild);

    closeButton.addEventListener("click", function() {
        section.hidden = true;
    });
});