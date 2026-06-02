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
}
// TODO: Show a confirmation message with the total cost.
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
const quantity = Number(prompt("Please enter a quantity between 1 and 10!"));
if (Number.isNaN(quantity)) {
  alert("You must enter a number.");
} else if (quantity < 1 || quantity > 10) {
  alert("Please choose a number between 1-10");
} else {
  const total = price * quantity;
  alert(`Hi ${username}! You selected ${quantity} ${item}(s). Your total cost is $${total.toFixed(2)}.`);
}
