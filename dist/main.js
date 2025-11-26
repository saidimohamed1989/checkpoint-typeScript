"use strict";
// Implement the Car class that implements Vehicle
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
// Create an instance of the Car class
const car = new Car("Toyota", "Corolla", 2020);
// Call the start method
car.start();
