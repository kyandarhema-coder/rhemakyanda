// Get references to the HTML elements
const colorBox = document.getElementById('color-box');
const changeBtn = document.getElementById('change-color-btn');

// Function to generate a random hex color code
function generateRandomColor() {
    // Generate a random number between 0 and 16777215 (FFFFFF in hex)
    const randomColor = Math.floor(Math.random()*16777215).toString(16);
    
    // Pad the color code with leading zeros if necessary
    return "#" + randomColor.padStart(6, '0');
}

// Function to handle the button click event
function handleColorChange() {
    const newColor = generateRandomColor();
    
    // Apply the new color to the container background
    colorBox.style.backgroundColor = newColor;

    // Optional: Change the button color slightly to contrast
    changeBtn.style.backgroundColor = generateRandomColor();
}

// Attach the event listener to the button
changeBtn.addEventListener('click', handleColorChange);

// Set an initial random color when the page loads
colorBox.style.backgroundColor = generateRandomColor();
changeBtn.style.backgroundColor = generateRandomColor();