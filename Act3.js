// Activity 1.2 OOP Recap
// Car Rental System

// ==============================
// 1. ABSTRACTION
// ==============================
class Vehicle {
    constructor(brand, model, rate) {
        this.brand = brand;
        this.model = model;
        this.rate = rate;
    }

    getInfo() {
        return `${this.brand} ${this.model} - PHP ${this.rate}/day`;
    }
}


// ==============================
// 2. INHERITANCE
// Vehicle -> Car
// ==============================
class Car extends Vehicle {
    constructor(brand, model, rate, seats) {
        super(brand, model, rate);
        this.seats = seats;
    }

    displayCar() {
        console.log(this.getInfo() + ` - Seats: ${this.seats}`);
    }
}


// ==============================
// 3. INHERITANCE
// Vehicle -> Motorcycle
// ==============================
class Motorcycle extends Vehicle {
    constructor(brand, model, rate, engine) {
        super(brand, model, rate);
        this.engine = engine;
    }

    displayMotorcycle() {
        console.log(this.getInfo() + ` - Engine: ${this.engine}cc`);
    }
}


// ==============================
// 4. ENCAPSULATION
// ==============================
class Customer {
    constructor(name, phone, license) {
        this.name = name;

        // Encapsulation
        let customerPhone = phone;
        let customerLicense = license;

        this.getPhone = function () {
            return customerPhone;
        };

        this.getLicense = function () {
            return customerLicense;
        };

        this.displayCustomer = function () {
            console.log(`Customer: ${this.name}`);
            console.log(`Phone: ${customerPhone}`);
            console.log(`License: ${customerLicense}`);
        };
    }
}


// ==============================
// OBJECT LITERAL 1
// ==============================
const rentalCompany = {
    name: "ABC Car Rental",
    location: "Philippines",
    contact: "09123456789"
};


// ==============================
// OBJECT LITERAL 2
// ==============================
const rentalRules = {
    minimumDays: 1,
    lateFee: 500,
    licenseRequired: true
};


// ==============================
// 3 ARRAYS
// ==============================
const cars = [
    new Car("Toyota", "Vios", 2000, 5),
    new Car("Honda", "Civic", 3000, 5)
];

const motorcycles = [
    new Motorcycle("Honda", "Click", 800, 125),
    new Motorcycle("Yamaha", "NMAX", 1200, 155)
];

const customers = [
    new Customer("Juan Dela Cruz", "09111111111", "LIC-001"),
    new Customer("Maria Santos", "09222222222", "LIC-002")
];


// ==============================
// 4 OBJECTS
// ==============================
const car1 = cars[0];
const car2 = cars[1];
const motorcycle1 = motorcycles[0];
const customer1 = customers[0];


// ==============================
// LOOP 1
// ==============================
console.log("=== CARS ===");

for (let i = 0; i < cars.length; i++) {
    cars[i].displayCar();
}


// ==============================
// LOOP 2
// ==============================
console.log("\n=== MOTORCYCLES ===");

for (let motorcycle of motorcycles) {
    motorcycle.displayMotorcycle();
}


// ==============================
// LOOP 3
// ==============================
console.log("\n=== CUSTOMERS ===");

customers.forEach(function (customer) {
    customer.displayCustomer();
});


// ==============================
// 3 CONDITIONALS
// ==============================

// Conditional 1
if (car1.rate >= 2000) {
    console.log("\nCar rental rate is PHP 2000 or higher.");
} else {
    console.log("\nCar rental rate is below PHP 2000.");
}


// Conditional 2
if (motorcycle1.engine > 100) {
    console.log("This motorcycle has an engine above 100cc.");
} else {
    console.log("This motorcycle has a small engine.");
}


// Conditional 3
if (rentalRules.licenseRequired) {
    console.log("A valid driver's license is required.");
} else {
    console.log("No driver's license is required.");
}


// ==============================
// COMPANY INFORMATION
// ==============================
console.log("\n=== RENTAL COMPANY ===");
console.log(`Company: ${rentalCompany.name}`);
console.log(`Location: ${rentalCompany.location}`);
console.log(`Contact: ${rentalCompany.contact}`);