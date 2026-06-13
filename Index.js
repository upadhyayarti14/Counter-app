// document.getElementById("cound-el").innerText = 5

// let count = 0
// console.log (count);





// 1. Create a variable, myAge, and set its value to your age

// 2. Log the myAge variable to the console

 let myAgee = 30
 console.log(myAgee)



 // 1. Create two variables, myAge and humanDogRatio
// 2. Multiply the two together and store the result in myDogAge 
// 3. Log myDogAge to the console


let myAge = 30
let humanDogRatio = 7
let myDogAge = myAge * humanDogRatio
console.log(myDogAge)


// Create a variable, bonusPoints. Initialize it as 50. Increase it to 100.
// Decrease it down to 25, and then finally increase it to 70
// Console.log the value after each step

let bonusPoints = 50
bonusPoints = bonusPoints + 50
console.log(bonusPoints)
bonusPoints = bonusPoints - 75
console.log(bonusPoints)
bonusPoints = bonusPoints + 45
console.log(bonusPoints)


// Create a function (you decide the name) that logs out the number 42 to the console
// Call/invoke the function

function logNumber(){
    console.log(42)
}

logNumber()


let lap1 = 34
let lap2 = 33
let lap3 = 36

// Create a function that logs out the sum of all the lap times
function sumLaps(){
    let sumTotal = lap1+lap2+lap3
    console.log(sumTotal)
}
sumLaps()


let lapsCompleted = 0

// Create a function that increments the lapsCompleted variable with one
// Run it three times

function lapsCount(){
    lapsCompleted = lapsCompleted + 1

}
lapsCount()

lapsCount()
lapsCount()

console.log(lapsCompleted)

// intialize the count as 0
// listen for clicks on the increment button
// increment the count variable when the button is clicked (log it out)
// change the count-el in the HTML to reflect the new count


let countEl = document.getElementById("count-el")
console.log(countEl)
let count = 0

function increment(){
    count = count + 1
    countEl.innerText = count
    
}
// 1. Create a function, save(), which logs out the count when it's called

function save(){
    console.log(count)
}

save()

// Create a variable, message, that stores the string: "You have tree new notifications"


let message = "You have tree new notifications"
console.log(message)

// Create a variable, messageToUser, that contains the message we have logged

let messageToUser = message + ", " + username + "!"

console.log(messageToUser)


// Create two variables, name and greeting. The name variable should store your name,
// and the greeting should store e.g. "Hi, my name is "

// Create a third variable, myGreeting, that contatenates the two strings
// Log myGreeting to the console

let name = "Arti Rani"
let greeting = "Hi, my name is "
let myGreeting =greeting +  name 
console.log(myGreeting)

//string always wins over number
console.log(4 + 5) //  9
console.log("2" + "4") // 24
console.log("5" + 1) // 51
console.log(100 + "100") // 100100


// Grab the welcome-el paragraph and store it in a variable called welcomeEl

// Create two variables (name & greeting) that contains your name
// and the greeting we want to render on the page

// Render the welcome message using welcomeEl.innerText

let welcomeEl = document.getElementById("welcome-el")
let name = "Arti Rani"
let greeting = "welcome back "

welcomeEl.innerText = greeting + name
console.log(welcomeEl)


// Add an emoji to the end! 👋
// WRITE YOUR CODE BELOW HERE
// HINT: count = count + 1

welcomeEl.innerText = greeting + name + "👋"
welcomeEl.innerText = welcomeEl.innerText +  "👋"
welcomeEl.innerText += "👋"



// Change this to use the plus equal technique you've learned

let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    
     count = count += 1
    countEl.innerText = count
}

function save() {
    console.log(count)
}


// 1. Grab the save-el paragrah and store it in a variable called saveEl
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.innerText = count
}

function save() {
    // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
    // 3. Render the variable in the saveEl using innerText
    // NB: Make sure to not delete the existing content of the paragraph
    console.log(count)
}

let saveEl = document.getElementById("save-el")
let count = 0

function save() {
    let countStr = count + " - "
    // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
    // 3. Render the variable in the saveEl using innerText
    saveEl.innerText = countStr
    // NB: Make sure to not delete the existing content of the paragraph
    console.log(count)
    count = 0
}

