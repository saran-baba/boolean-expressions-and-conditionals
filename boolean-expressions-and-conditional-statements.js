/*

Objective:
You will practice creating and combining boolean expressions
to drive logic and outcomes in you program.

Instructions:
If you are not familiar with the concept of a text-based adventure game,
let's set the scene...
Example: "You wake up in a dark forest. There are two paths ahead of you:
one leading to the mountains and one to a village.
Your choices will determine your fate!"

Define the Requirements: You must:
  - Write conditional statements to handle player choices.
  - Use boolean expressions to combine multiple conditions.
  - Include at least one use of logical operators (&&, ||, !).

Starter Code:
  - Run the following command in your terminal to install the readline-sync module:
    npm install readline-sync

Paste the following code into your editor:




console.log("You see two paths: one leads to the mountains, the other to the village.");
const choice = readline.question("Do you go to the 'mountains' or the 'village'?");

if (choice === "mountains" && hasTorch) {
  console.log("You safely navigate through the dark mountains.");
} else if (choice === "mountains" && !hasTorch) {
  console.log("It's too dark to proceed. You decide to turn back.");
} else if (choice === "village" || hasMap) {
  console.log("You find your way to the village.");
} else {
  console.log("You get lost and wander aimlessly.");
}
*/
/* 

Add Customization and expand the game:
  - Add more choices and scenarios.
  - Include additional items (e.g., a sword, a compass).
  - Use nested conditionals and logical operators to create complex outcomes.

*/
const readline = require('readline-sync');

let hasTorch;
let hasMap;
let hascompass;
let haslifejacket;
let hasCar;
console.log(`Welcome to the adventure!
  You woke up in the middle of no where!
  You have walked long and found two paths.
  One leads to a Mountain and other to a village.
  Your choice, Your Journey!!!!`);
const choice1 = readline.question("Do you go to the 'mountains' or the 'village'? ");

if (choice1 === "mountains")
  {
  hascompass = readline.question("Do you have compass?");
  if(hascompass === "yes")
    {
    console.log("Next you see a river and a cave.");
    const choice2 = readline.question("Do you go to 'river' or 'cave'?");
    if (choice2 === "river")
    {
      haslifejacket = readline.question("Do you have a life jacket? ");
      if (haslifejacket === "yes")
      {
        console.log("have a nice Journey");
      }
      else if (haslifejacket === "no")
      {
        console.log("Not advisable to go to river");
      }
      else console.log("Not valid input! Bye");
    }
    else if(choice2 === "cave")
    {
      hasTorch = readline.question("Do you have a flashlight? ");
       if (hasTorch === "yes")
       {
        console.log("have a nice Journey");
       }
       else if (hasTorch === "no")
       {
        console.log("Its too dark in there!");
       }
       else console.log("Not valid input! Bye");
    }
    else console.log("Not valid input! Bye");
}
  else {
    console.log("Get a compass to continue.");
       }
      }
else if (choice1 === "village")
  {
   hasMap = readline.questionInt("Do you have a map? Enter '1' if yes, Enter '0' if no: ");
   hasCar = readline.questionInt("Do you have a car? Enter '1' if yes, Enter '0' if no: ");
     if (hasMap && hasCar)
       {
        console.log("Have a nice Journey");
      }
      else if(!(hasMap || hasCar))
      { 
        console.log("Please quit the journey");
      }
      else {
        console.log("You need both to continue the journey");
      }
  }
  else 
   console.log("Not valid input! Bye");
  