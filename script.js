function canEatDessert(finishedVegetables, isWeekend, isBirthday) { // this is my 3 parameter function
    return finishedVegetables && (isWeekend || isBirthday); // this returns the condition witout then need for if else statement and tells us if i have eaten my vegetables and if its the weekend or my birthday
}
console.log(canEatDessert(false, true, true));






function areOpposites(friend1Answer, friend2Answer) { // this is my 2 parameter function
    return (friend1Answer === "true" && friend2Answer === "false") || (friend1Answer === "false" && friend2Answer === "true"); // this returns if thier answers are the same the condition without the need for if else statement
}
console.log(areOpposites("true", "true"));





const weather = ["sunny", "cloudy", "stormy", "snowy"] // this is my array to store the weather conditions
function canPlayOutside(isRaining, weather) { // this is my 2 parameter function
    return !isRaining && (weather === "sunny" || weather === "cloudy")   // this returns if its not raining and if the weather is sunny or cloudy without the need for if else statement
}
console.log(canPlayOutside(false, "sunny"));

