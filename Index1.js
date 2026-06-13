// 1. Grab the save-el paragrah and store it in a variable called saveEl
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
}


let saveEl = document.getElementById("save-el")


function save() {
    let countStr = count + " - "
    // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
    // 3. Render the variable in the saveEl using innerText
    saveEl.textContent += countStr 
    // NB: Make sure to not delete the existing content of the paragraph
    count = 0
    countEl.textContent = 0
    
    
    
}


// Create two variables, firstName and lastName

// Concatenate the two variables into a third variable called fullName

// Log fullName to the console

let firstName = "Arti"
let lastName = "Upadhyay"
let fullName = firstName + " " + lastName
console.log(fullName)