# Import Tkinter to create the graphical user interface (GUI)
import tkinter as tk

# Import Image to open and resize images,
# and ImageTk to display images inside Tkinter
from PIL import Image, ImageTk

# Import os to check whether image files exist
import os


# Store the information for the four Filipino recipes.
# Each recipe is a dictionary containing its details.
recipes = [
    {
        "name": "Chicken Adobo",
        "time": "45 minutes",
        "level": "Easy",
        "ingredients": "Chicken, soy sauce, vinegar, garlic, bay leaves, pepper",
        "instructions": "Cook chicken with soy sauce and garlic. "
                       "Add vinegar, bay leaves, pepper, and water. "
                       "Simmer until tender.",
        "image": "images/chicken adobo.jpg"
    },
    {
        "name": "Pork Sinigang",
        "time": "1 hour",
        "level": "Medium",
        "ingredients": "Pork, tamarind, tomatoes, radish, string beans, kangkong",
        "instructions": "Boil pork until tender. Add tomatoes, tamarind, "
                       "radish, and string beans. Add kangkong before serving.",
        "image": "images/pork sinigang.jpg"
    },
    {
        "name": "Kare-Kare",
        "time": "1 hour 30 minutes",
        "level": "Hard",
        "ingredients": "Beef, peanut butter, peanuts, eggplant, string beans, pechay",
        "instructions": "Boil the meat until tender. Add peanut sauce "
                       "and vegetables. Cook until everything is tender.",
        "image": "images/kare kare.jpg"
    },
    {
        "name": "Lechon Kawali",
        "time": "1 hour",
        "level": "Medium",
        "ingredients": "Pork belly, salt, garlic, bay leaves, pepper, cooking oil",
        "instructions": "Boil pork until tender. Let it dry, then deep-fry "
                       "until golden and crispy. Slice and serve.",
        "image": "images/lechon kawali.jpg"
    }
]


# Create the main application window
root = tk.Tk()
root.title("RecipeBook - Filipino Recipes")
root.geometry("800x700")
root.configure(bg="#F3E5D0")


# Create the main title label
title = tk.Label(
    root,
    text="RecipeBook",
    font=("Georgia", 30, "bold"),
    bg="#F3E5D0",
    fg="#5A3E2B"
)

# Display the title with vertical spacing
title.pack(pady=5)


# Create a subtitle below the main title
subtitle = tk.Label(
    root,
    text="Filipino Recipe Collection",
    font=("Arial", 14),
    bg="#F3E5D0",
    fg="#5A3E2B"
)

# Display the subtitle
subtitle.pack(pady=5)


# Create a frame to hold the search box and buttons
search_frame = tk.Frame(root, bg="#F3E5D0")
search_frame.pack(pady=15)

# Create the search input field
search_entry = tk.Entry(
    search_frame,
    width=35,
    font=("Arial", 11)
)

# Place the search box in row 0, column 0
search_entry.grid(row=0, column=0, padx=5)


# Function to display the recipe cards
def display_recipes(recipe_list):

    # Remove existing widgets from the recipe card area
    for widget in cards_frame.winfo_children():
        widget.destroy()

    # Loop through the provided recipes
    for i, recipe in enumerate(recipe_list):
        create_card(recipe, i)


# Function to search recipes by name
def search_recipes():

    text = search_entry.get().lower()

    # Keep only recipes whose names contain the search text
    results = [
        recipe for recipe in recipes
        if text in recipe["name"].lower()
    ]
    display_recipes(results)


# Function to clear the search field
def clear_search():
    search_entry.delete(0, tk.END)
    display_recipes(recipes)


# Create the Search button
search_button = tk.Button(
    search_frame,
    text="Search",
    command=search_recipes, 
    bg="#9A6B45",
    fg="white",
    width=8
)

# Place the Search button beside the search box
search_button.grid(row=0, column=1, padx=3)


# Create the Clear button
clear_button = tk.Button(
    search_frame,
    text="Clear",
    command=clear_search,  
    bg="#9A6B45",
    fg="white",
    width=8
)

# Place the Clear button beside the Search button
clear_button.grid(row=0, column=2, padx=3)


# Create a frame that will contain all recipe cards
cards_frame = tk.Frame(root, bg="#F3E5D0")

# Display the recipe card container
cards_frame.pack()


# Function to open a separate window with recipe details
def view_recipe(recipe):

    # Create a secondary window connected to the main window
    window = tk.Toplevel(root)
    # Set the window title to the selected recipe's name
    window.title(recipe["name"])
    # Set the details window size
    window.geometry("500x500")
    # Set the details window background color
    window.configure(bg="#FFF9F0")

    tk.Label(
        window,
        text=recipe["name"],
        font=("Georgia", 22, "bold"),
        bg="#FFF9F0",
        fg="#5A3E2B"
    ).pack(pady=10)

    tk.Label(
        window,
        text="Cooking Time: " + recipe["time"],
        font=("Arial", 11),
        bg="#FFF9F0",
        fg="#5A3E2B"
    ).pack()

    tk.Label(
        window,
        text="Difficulty: " + recipe["level"],
        font=("Arial", 11),
        bg="#FFF9F0",
        fg="#5A3E2B"
    ).pack(pady=5)

    tk.Label(
        window,
        text="Ingredients",
        font=("Arial", 13, "bold"),
        bg="#FFF9F0",
        fg="#5A3E2B"
    ).pack(pady=5)

    # wraplength moves long text onto multiple lines
    tk.Label(
        window,
        text=recipe["ingredients"],
        wraplength=430,
        bg="#FFF9F0",
        fg="#5A3E2B"
    ).pack()

    tk.Label(
        window,
        text="Instructions",
        font=("Arial", 13, "bold"),
        bg="#FFF9F0",
        fg="#5A3E2B"
    ).pack(pady=5)

    # justify="left" aligns multiline text to the left
    tk.Label(
        window,
        text=recipe["instructions"],
        wraplength=430,
        justify="left",
        bg="#FFF9F0",
        fg="#5A3E2B"
    ).pack(pady=5)

    # Create a button that closes the details window
    tk.Button(
        window,
        text="Close",
        command=window.destroy,
        bg="#9A6B45",
        fg="white"
    ).pack(pady=15)


# Function to toggle a recipe's Favorite button
def favorite(button):

    # Check whether the button currently says Favorite
    if button["text"] == "☆ Favorite":
        button.config(text="★ Favorited")

    else:
        button.config(text="☆ Favorite")


# Function to create an individual recipe card
def create_card(recipe, index):

    card = tk.Frame(
        cards_frame,
        bg="#FFF0F0",
        bd=1,
        relief="solid",
        padx=8,
        pady=8
    )

    # Calculate the row for a two-column layout
    row = index // 2
    column = index % 2

    # Position the card in the grid
    card.grid(
        row=row,
        column=column,
        padx=8,
        pady=7
    )

    # Get the image file path from the recipe dictionary
    image_path = recipe["image"]

    # Check whether the image file exists
    if os.path.exists(image_path):
        image = Image.open(image_path)
        image.thumbnail((250, 120))
        photo = ImageTk.PhotoImage(image)

        image_label = tk.Label(
            card,
            image=photo,
            bg="#FFF9F0"
        )

        image_label.image = photo
        image_label.pack()

    # Display the recipe name on the card
    tk.Label(
        card,
        text=recipe["name"],
        font=("Georgia", 14, "bold"),
        bg="#FFF9F0",
        fg="#5A3E2B"
    ).pack(pady=5)

    # Display the cooking time and difficulty
    tk.Label(
        card,
        text=recipe["time"] + " | " + recipe["level"],
        bg="#FFF9F0",
        fg="#5A3E2B"
    ).pack()

    # Create a frame to hold the card's buttons
    button_frame = tk.Frame(card, bg="#FFF9F0")
    button_frame.pack(pady=5)

    # Create the View Recipe button
    tk.Button(
        button_frame,
        text="View Recipe",
        # lambda lets the button call view_recipe
        command=lambda: view_recipe(recipe),

        bg="#9A6B45",
        fg="white"
    ).pack(side="left", padx=3)

    # Create the Favorite button
    favorite_button = tk.Button(
        button_frame,
        text="☆ Favorite",
        command=lambda: favorite(favorite_button),
        bg="#9A6B45",
        fg="white"
    )

    favorite_button.pack(side="left", padx=3)

# Function to exit the application
def exit_app():
    root.destroy()


# Create the Exit button
exit_button = tk.Button(
    root,
    text="Exit",
    command=exit_app,  
    bg="#9A6B45",
    fg="white",
    width=10
)

# Display the Exit button
exit_button.pack(pady=15)


# Display all four recipes when the application starts
display_recipes(recipes)

# Start Tkinter's event loop so the window responds to user actions
root.mainloop()