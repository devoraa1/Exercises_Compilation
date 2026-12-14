// =============================================
// ACTIVITY 1.2 - OOP RECAP
// FOOD ORDERING SYSTEM
// =============================================


// =============================================
// 1. OBJECT LITERALS - 2
// =============================================

const restaurant = {
    name: "Ariane's Food House",
    location: "Samar"
};

const deliveryInfo = {
    service: "Regular Delivery",
    fee: 50
};


// =============================================
// 2. ARRAYS - 3
// =============================================

const foodNames = [
    "Burger",
    "Pizza",
    "Fried Chicken",
    "French Fries"
];

const foodPrices = [
    80,
    150,
    120,
    60
];

const categories = [
    "Main",
    "Main",
    "Main",
    "Side Dish"
];


// =============================================
// 3. VARIABLES / PROPERTIES
// =============================================

let customerName = "Ariane";
let customerAge = 24;
let orderTotal = 0;


// =============================================
// 4. ABSTRACTION
// =============================================

class Person {

    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    // Abstract method
    introduce() {
        throw new Error("This method must be implemented.");
    }
}


// =============================================
// 5. CLASS #2 - CUSTOMER
// INHERITANCE #1
// Customer inherits from Person
// =============================================

class Customer extends Person {

    // ENCAPSULATION #1
    // Private property
    #customerID;

    constructor(name, age, customerID) {
        super(name, age);
        this.#customerID = customerID;
    }

    // METHOD #1
    introduce() {
        return `Customer: ${this.name}`;
    }

    // METHOD #2
    getCustomerID() {
        return this.#customerID;
    }

    // METHOD #3
    displayCustomer() {
        console.log(
            `Customer: ${this.name} | Age: ${this.age}`
        );
    }
}


// =============================================
// 6. CLASS #3 - DELIVERY RIDER
// INHERITANCE #2
// DeliveryRider inherits from Person
// =============================================

class DeliveryRider extends Person {

    // ENCAPSULATION #2
    // Private property
    #riderID;

    constructor(name, age, riderID) {
        super(name, age);
        this.#riderID = riderID;
    }

    // METHOD #4
    introduce() {
        return `Delivery Rider: ${this.name}`;
    }

    // METHOD #5
    getRiderID() {
        return this.#riderID;
    }

    // METHOD #6
    deliverOrder() {
        console.log(`${this.name} is delivering the order.`);
    }
}


// =============================================
// 7. CLASS #4 - FOOD ORDER
// =============================================

class FoodOrder {

    constructor(food, price, quantity) {
        this.food = food;
        this.price = price;
        this.quantity = quantity;
    }

    // METHOD #7
    calculateTotal() {
        return this.price * this.quantity;
    }

    // METHOD #8
    displayOrder() {
        console.log(
            `${this.food} x ${this.quantity} = ₱${this.calculateTotal()}`
        );
    }
}


// =============================================
// 8. OBJECTS - 4
// =============================================

const customer1 = new Customer(
    "Ariane",
    24,
    "CUS001"
);

const customer2 = new Customer(
    "Maria",
    21,
    "CUS002"
);

const rider1 = new DeliveryRider(
    "John",
    25,
    "RID001"
);

const order1 = new FoodOrder(
    "Burger",
    80,
    2
);


// =============================================
// 9. CONDITIONAL #1
// Check customer's age
// =============================================

if (customer1.age >= 18) {
    console.log(customer1.name + " can place an order.");
} else {
    console.log(customer1.name + " is too young to place an order.");
}


// =============================================
// 10. CONDITIONAL #2
// Check food price
// =============================================

if (order1.price >= 100) {
    console.log("This is an expensive food item.");
} else {
    console.log("This is an affordable food item.");
}


// =============================================
// 11. CONDITIONAL #3
// Check discount
// =============================================

orderTotal = order1.calculateTotal();

if (orderTotal >= 300) {
    console.log("Customer receives a 10% discount.");
} else if (orderTotal >= 200) {
    console.log("Customer receives a 5% discount.");
} else {
    console.log("No discount available.");
}


// =============================================
// 12. LOOP #1 - FOR LOOP
// Display food names
// =============================================

console.log("\n===== AVAILABLE FOOD =====");

for (let i = 0; i < foodNames.length; i++) {
    console.log(
        `${foodNames[i]} - ₱${foodPrices[i]}`
    );
}


// =============================================
// 13. LOOP #2 - FOR...OF LOOP
// Display categories
// =============================================

console.log("\n===== FOOD CATEGORIES =====");

for (let category of categories) {
    console.log(category);
}


// =============================================
// 14. LOOP #3 - WHILE LOOP
// Display food count
// =============================================

console.log("\n===== FOOD COUNT =====");

let count = 0;

while (count < foodNames.length) {
    console.log(`Food item ${count + 1}: ${foodNames[count]}`);
    count++;
}


// =============================================
// 15. DISPLAY CUSTOMER INFORMATION
// =============================================

console.log("\n===== CUSTOMER INFORMATION =====");

customer1.displayCustomer();

console.log(customer1.introduce());

console.log(
    "Customer ID:",
    customer1.getCustomerID()
);


// =============================================
// 16. DISPLAY SECOND CUSTOMER
// =============================================

console.log("\n===== SECOND CUSTOMER =====");

customer2.displayCustomer();

console.log(customer2.introduce());


// =============================================
// 17. DISPLAY DELIVERY RIDER
// =============================================

console.log("\n===== DELIVERY RIDER =====");

console.log(rider1.introduce());

console.log(
    "Rider ID:",
    rider1.getRiderID()
);

rider1.deliverOrder();


// =============================================
// 18. DISPLAY ORDER
// =============================================

console.log("\n===== ORDER DETAILS =====");

order1.displayOrder();

console.log(
    "Order Total: ₱" + order1.calculateTotal()
);


// =============================================
// 19. DISPLAY RESTAURANT INFORMATION
// OBJECT LITERAL #1
// =============================================

console.log("\n===== RESTAURANT =====");

console.log("Restaurant:", restaurant.name);
console.log("Location:", restaurant.location);


// =============================================
// 20. DISPLAY DELIVERY INFORMATION
// OBJECT LITERAL #2
// =============================================

console.log("\n===== DELIVERY =====");

console.log("Service:", deliveryInfo.service);
console.log("Delivery Fee: ₱" + deliveryInfo.fee);


// =============================================
// 21. FINAL TOTAL
// =============================================

let finalTotal = order1.calculateTotal() + deliveryInfo.fee;

console.log("\n===== FINAL BILL =====");

console.log("Food Total: ₱" + order1.calculateTotal());
console.log("Delivery Fee: ₱" + deliveryInfo.fee);
console.log("Final Total: ₱" + finalTotal);


// =============================================
// PROGRAM COMPLETE
// =============================================

console.log("\n===== ORDER COMPLETE =====");
console.log("Thank you for ordering from " + restaurant.name + "!");