// Stores the details of all four Filipino recipes in an array
const recipes = [
{
name: "Chicken Adobo",
time: "45 minutes",
level: "Easy",
ingredients: "Chicken, soy sauce, vinegar, garlic, bay leaves, pepper",
instructions:
"Cook chicken with soy sauce and garlic. " +
"Add vinegar, bay leaves, pepper, and water. " +
"Simmer until tender.",
image: "images/chicken adobo.jpg"
},
{
name: "Pork Sinigang",
time: "1 hour",
level: "Medium",
ingredients: "Pork, tamarind, tomatoes, radish, string beans, kangkong",
instructions:
"Boil pork until tender. Add tomatoes, tamarind, " +
"radish, and string beans. Add kangkong before serving.",
image: "images/pork sinigang.jpg"
},
{
name: "Kare-Kare",
time: "1 hour 30 minutes",
level: "Hard",
ingredients: "Beef, peanut butter, peanuts, eggplant, string beans, pechay",
instructions:
"Boil the meat until tender. Add peanut sauce " +
"and vegetables. Cook until everything is tender.",
image: "images/kare kare.jpg"
},
{
name: "Lechon Kawali",
time: "1 hour",
level: "Medium",
ingredients: "Pork belly, salt, garlic, bay leaves, pepper, cooking oil",
instructions:
"Boil pork until tender. Let it dry, then deep-fry " +
"until golden and crispy. Slice and serve.",
image: "images/lechon kawali.jpg"
}
];

// Displays recipe cards on the page
function displayRecipes(list) {
const cards = document.getElementById("cards");

// Clears existing cards before displaying the new results
cards.innerHTML = "";

list.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "card";

    // Creates the card content, including the image and action buttons
    card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.name}">
        <h2>${recipe.name}</h2>
        <p>${recipe.time} | ${recipe.level}</p>
        <button onclick="viewRecipe(${recipes.indexOf(recipe)})">
            View Recipe
        </button>
        <button onclick="favorite(this)">
            &#9734; Favorite
        </button>
    `;

    // Adds the completed recipe card to the page
    cards.appendChild(card);
});

}

// Searches recipe names based on the text entered by the user
function searchRecipes() {
const text = document
.getElementById("search")
.value
.toLowerCase();

// Filters the recipes to find names containing the search text
const results = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(text)
);

displayRecipes(results);

}

// Clears the search field and displays all recipes again
function clearSearch() {
document.getElementById("search").value = "";
displayRecipes(recipes);
}

// Toggles the Favorite button between favorited and not favorited
function favorite(button) {
if (button.innerHTML.includes("Favorite")) {
button.innerHTML = "Favorited";
} else {
button.innerHTML = "Favorite";
}
}

// Opens a modal window showing the selected recipe's full details
function viewRecipe(index) {
const recipe = recipes[index];
const modal = document.createElement("div");
modal.className = "modal";
modal.style.display = "block";

// Adds recipe information and buttons for closing the modal
modal.innerHTML = `
    <div class="modal-box">
        <button class="close" onclick="this.parentElement.parentElement.remove()">
            X
        </button>
        <h2>${recipe.name}</h2>
        <p><b>Cooking Time:</b> ${recipe.time}</p>
        <p><b>Difficulty:</b> ${recipe.level}</p>
        <h3>Ingredients</h3>
        <p>${recipe.ingredients}</p>
        <h3>Instructions</h3>
        <p>${recipe.instructions}</p>
        <button onclick="this.parentElement.parentElement.remove()">
            Close
        </button>
    </div>
`;

// Adds the modal to the webpage so the user can see it
document.body.appendChild(modal);

}

// Attempts to close the browser window and displays an exit message
function exitApp() {
window.close();
alert("You can close this browser tab to exit RecipeBook.");
}

// Displays all recipes when the webpage first loads
displayRecipes(recipes);