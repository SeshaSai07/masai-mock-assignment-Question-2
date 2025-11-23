function displayCar()
{
    console.log("This is a Car");
}
function displayTruck()
{
    console.log("This is a Truck");
}
function displayBike()
{
    console.log("This is a bike");
}

function vehicleInfo(vehicleCategory, callBackFn) {
    console.log("vehicle category:", vehicleCategory);
    callBackFn();
}
vehicleInfo("Car", displayCar);
vehicleInfo("Truck", displayTruck);
vehicleInfo("Bike", displayBike);