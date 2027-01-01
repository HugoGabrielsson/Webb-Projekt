// Get the destination form
const destinationForm = document.getElementById("destination-form");

// Get the destination list
const destinationList = document.getElementById("destination-list");

// Get the favorites list
const favoritesList = document.getElementById("favorites-list");

// Get the message box
const messageBox = document.getElementById("message-box");

// Show a message
function showMessage(message, type) {
    messageBox.textContent = message;
    messageBox.className = "message-box " + type;
    messageBox.style.display = "block"; 

    setTimeout(function() {
        messageBox.style.display = "none";
    }, 5000);
}

// Keep track of the destination being edited
let editingColumn = null;

// Handle form submission
destinationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get destination infromation from the form
    const destinationName = document.getElementById("destination-name").value;
    const destinationCountry = document.getElementById("destination-country").value;
    const destinationCategory = document.getElementById("destination-category").value;
    const destinationBudget = document.getElementById("destination-budget").value;
    const destinationNotes = document.getElementById("destination-notes").value;
    const destinationStatus = document.getElementById("destination-status").value;

    // Create a destination object
    const destination = {
        name: destinationName,
        country: destinationCountry,
        category: destinationCategory,
        budget: destinationBudget,
        notes: destinationNotes,
        status: destinationStatus
    };

    // Update existing destination
    if (editingColumn !== null) {
        const cardContent = editingColumn.querySelector(".destination-card-content");

        cardContent.querySelector(".destination-status").textContent = destination.status;
        cardContent.querySelector("h3").textContent = destination.name;
        cardContent.querySelector(".destination-country").textContent = destination.country;
        cardContent.querySelector(".destination-category").textContent = destination.category;
        cardContent.querySelector(".destination-budget").textContent = "Estimated budget: " + destination.budget + " SEK";
        cardContent.querySelector(".destination-notes").textContent = destination.notes;

        editingColumn.destination = destination;

        // Update favorite copy if destination is a favorite 
        if (editingColumn.favoriteCopy) {
            const favoriteContent = editingColumn.favoriteCopy.querySelector(".destination-card-content");

            favoriteContent.querySelector(".destination-status").textContent = destination.status;
            favoriteContent.querySelector("h3").textContent = destination.name;
            favoriteContent.querySelector(".destination-country").textContent = destination.country;
            favoriteContent.querySelector(".destination-category").textContent = destination.category
            favoriteContent.querySelector(".destination-budget").textContent = "Estimated budget: " + destination.budget + " SEK";
            favoriteContent.querySelector(".destination-notes").textContent = destination.notes;
        }

        showMessage("Destination updated successfully!", "success");
        editingColumn = null;
        destinationForm.querySelector('button[type="submit"]').textContent = "Add destination";
        destinationForm.reset();

        return;
    }


    // Create destination card
    const column = document.createElement("div");
    column.classList.add("col-md-6", "col-lg-4");

    const card = document.createElement("div");
    card.classList.add("destination-card");

    // Create destination image container
    const imageContainer = document.createElement("div");
    imageContainer.classList.add("destination-image-container");

    // Create image placeholder
    const imagePlaceholder = document.createElement("div");
    imagePlaceholder.classList.add("destination-image-placeholder");

    // Create favorite button
    const favoriteButton = document.createElement("button");
    favoriteButton.classList.add("favorite-button");
    favoriteButton.textContent = "♡";
    favoriteButton.type = "button";
    favoriteButton.setAttribute("aria-label", "Add to favorites");
    let isFavorite = false;

    // Handle favorite button click
    favoriteButton.addEventListener("click", function() {
        isFavorite = !isFavorite;

        if(isFavorite) {
            favoriteButton.textContent = "♥";
            favoriteButton.style.color = "#e63946";
            favoriteButton.setAttribute("aria-label", "Remove from favorites");

            const favoriteColumn = column.cloneNode(true);
            favoriteColumn.classList.add("favorite-copy");
            column.favoriteCopy = favoriteColumn;

            favoriteColumn.querySelector(".favorite-button").remove();
            favoriteColumn.querySelector(".destination-actions").remove();

            favoritesList.appendChild(favoriteColumn);
        } 
        else {
            favoriteButton.textContent = "♡";
            favoriteButton.style.color = "#ffffff";
            favoriteButton.setAttribute("aria-label", "Add to favorites");

            if (column.favoriteCopy) {
                column.favoriteCopy.remove();
                column.favoriteCopy = null;
            }
        }
    });

    // Add image elements to container
    imageContainer.append(imagePlaceholder, favoriteButton);

    const cardContent = document.createElement("div");
    cardContent.classList.add("destination-card-content");

    const status = document.createElement("span");
    status.classList.add("destination-status");
    status.textContent = destination.status;

    const title = document.createElement("h3");
    title.textContent = destination.name;

    const country = document.createElement("p");
    country.classList.add("destination-country");
    country.textContent = destination.country;

    const category = document.createElement("p");
    category.classList.add("destination-category");
    category.textContent = destination.category;

    const budget = document.createElement("p");
    budget.classList.add("destination-budget");
    budget.textContent = "Estimated budget: " + destination.budget + " SEK";

    const notes = document.createElement("p");
    notes.classList.add("destination-notes");
    notes.textContent = destination.notes;

    // Create delete button
    const actions = document.createElement("div");
    actions.classList.add("destination-actions");

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("btn", "btn-outline-danger");
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";

    // Create edit button
    const editButton = document.createElement("button");
    editButton.classList.add("btn", "btn-outline-success");
    editButton.textContent = "Edit";
    editButton.type = "button";

    // Delete destination card
    deleteButton.addEventListener("click", function() {
        if (column.favoriteCopy) {
            column.favoriteCopy.remove();
        }

        column.remove();
        showMessage("Destination deleted successfully!", "success");
    });

    // Edit destination
    editButton.addEventListener("click", function() {
        editingColumn = column;

        document.getElementById("destination-name").value = destination.name;
        document.getElementById("destination-country").value = destination.country;
        document.getElementById("destination-category").value = destination.category;
        document.getElementById("destination-budget").value = destination.budget;
        document.getElementById("destination-notes").value = destination.notes;
        document.getElementById("destination-status").value = destination.status;

        destinationForm.querySelector('button[type="submit"]').textContent = "Save changes";

        destinationForm.scrollIntoView({behavior: "smooth"});
    });

    // Add buttons to card
    actions.append(editButton, deleteButton);

    // Add content to card 
    cardContent.append(status, title, country, category, budget, notes, actions);
    card.append(imageContainer, cardContent);
    column.appendChild(card);
    column.destination = destination;
    destinationList.appendChild(column);
    showMessage("Destination added successfully!", "success");

    destinationForm.reset();


});

