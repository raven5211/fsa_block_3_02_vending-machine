const username = prompt("What's your name?");
alert(`Hello, ${username}!`);

const selectionInput = prompt(`Please select one of the following options.
[1] Pretzels ($1.99)
[2] Chips ($0.99)
[3] Popcorn ($1.49)
`);

const selection = Number(selectionInput);

if (Number.isNaN(selection)) {
  alert("You must enter a number.");
} else if (selection < 1 || selection > 3) {
  alert("Your number must be 1, 2, or 3.");
} else {
  let item;
  let price;

  // TODO: add `else if` statements for the other selections
  if (selection === 1) {
    item = "pretzels";
    price = 1.99;
  } else if (selection === 2) {
    item = "chips";
    price = 0.99;
  } else if (selection === 3) {
    item = "popcorn";
    price = 1.49;
  } else {
    // We should never reach this code because of our earlier input validation.
    alert("Sorry! Something went wrong.");
  }

  // TODO: Prompt the user for a quantity between 1 and 10. Validate their input!
  let quant = Number(prompt("please select a quantity between 1 and 10"));
  if (Number.isNaN(quant)) {
    alert("You must eneter a number.");
    quant = Number(prompt("please select a quantity between 1 and 10"));
  } else if (quant < 1 || quant > 10) {
    alert("Your number must be between 1 and 10");
    quant = Number(prompt("please select a quantity between 1 and 10"));
  }

  // TODO: Show a confirmation message with the total cost.
  outMsg = `Thank you for your purchase, ${username}. Here are ${quant} ${item}. That will be $${price * quant}`;
  alert(outMsg);
  console.log(outMsg);
}
