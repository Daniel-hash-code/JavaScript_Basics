// For loop
for (let i = 0; i < 5; i++) {
    console.log("Iteration: " + i);
}

// While loop
while (true) {
    let userInput = prompt("Enter a number (or type 'exit' to quit):");
    if (userInput.toLowerCase() === 'exit') {
        break;
    }
    console.log("You entered: " + userInput);
}