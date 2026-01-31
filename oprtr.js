

function checkReturn() {

    const order = {
    itemName : "Samsung Galaxy S21",
    isDelivered : true,
    daysSinceDelivery : 5
};

console.log("itemName exists in order:", "itemName" in order);


const message = (order.isDelivered && order.daysSinceDelivery <= 7) 
? "Eligible for return."
: "Return Period Expired.";


document.getElementById("demo").innerHTML = message;


delete order.daysSinceDelivery;

console.log("Update order object:",order);
}



