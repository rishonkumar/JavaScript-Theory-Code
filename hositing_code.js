// Hositing is like accessing variable and methods even before initalzing it
getName()

getName2() // undefined in case of arrow function it behave as another variable
console.log(x); // undefined
console.log(getName) // it will print the function itself

var x = 10

function getName() {
    console.log("Hello");
    
}



var getName2 = () => {
    console.log("dd");
}
