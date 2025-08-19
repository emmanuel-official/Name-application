const btnElement = document.querySelector('button');
const spanElement = document.getElementById('update');


btnElement.onclick = function(){
    // Prompt the user for their name and update the span element with it
    const yourName = prompt("Please Enter Your Name:");
    if (yourName === null || yourName.trim() === "") {
        alert("Name cannot be empty. Please try again.");
        return;
    }
    if (yourName.length > 10) {
        alert("Name is too long. Please enter a name with 10 characters or less.");
        return;
    }   
    // Update the span element with the user's name
    
    spanElement.textContent = yourName;
}