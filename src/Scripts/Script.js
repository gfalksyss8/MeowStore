const hej = "hej";

// Change header button
function button() 
{
    document.getElementById("myHeader").innerText = "Button pushed";
}

// Create interval
let value = 0;
setInterval(incrementValue, 1000);

// Increment value
function incrementValue()
{
    value++;
    document.getElementById("myTimer").innerText = `Cats bought: ${value}`;
}

let age = 10;
let myAge = age;

function superButton() 
{
    age = 11;
    document.getElementById("age").innerText = `${age}`;
    document.getElementById("myAge").innerText = `${myAge}`;
}