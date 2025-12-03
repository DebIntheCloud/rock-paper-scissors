// Get to DOM elements
const gameContainer = document.querySelector(".container"),
userResult = document.querySelector(".user_result img"),
cpuResult = document.querySelector(".cpu_result img"),
result = document.querySelector(".result"),
// this line below makes the three options an array
optionImages = document.querySelectorAll(".option_image");

// Loop through each option image element
optionImages.forEach((image, index) => {
    image.addEventListener("click", (e) => {
        image.classList.add ("active");

        userResult.src = cpuResult.src = "images/rock.png";
        result.textContent = "Wait...";

// Loop through each option image again
optionImages.forEach((image2, index2) => {
    // If the current index doesn't match the clicked index
    // Remove the "active" class from the other option images
    // It means: When you click one image, make it active, 
    // and remove active from every other image
    index !== index2 && image2.classList.remove("active");
});

gameContainer.classList.add("start");

// Set a timeout to delay the result calculation
let timeout = setTimeout (()=> {
    gameContainer.classList.remove("start");

// Get the source of the clicked option image
let imageSrc = e.target.querySelector("img").src;
// Set the user iamge to the clicked option image
userResult.src = imageSrc;

// Generate a random number between 2 and 0
let randomNumber = Math.floor(Math.random() * 3);
// Create an array of CPU image options
let cpuImages = ["images/rock.png", "images/paper.png", "images/scissors.png"];
// Set the CPU image to a random option for the array
cpuResult.src = cpuImages[randomNumber];

// Assign a letter value to the CPU option (R for rock, P for paper, S for scissors)
let cpuValue = ["R", "P", "S"][randomNumber];
// Assign a letter value to the clicked option (based on index)
let userValue = ["R", "P", "S"][index];

// Create an object with all possible outcomes
let outcomes = {
        "RR": "Draw",
        "PP": "Draw",
        "SS": "Draw",
        "RP": "Cpu",
        "RS": "User",
        "PR": "User",
        "PS": "Cpu",
        "SR": "Cpu",
        "SP": "User"
};

// Look up the outcome based on user and CPU options (object key lookup)
//Go to the outcomes object, find the property whose key matches the two letters combined.
let outcomeValue = outcomes[userValue + cpuValue];

// Display the result. ternary operator — a mini version of an if…else
result.textContent = userValue === cpuValue ? "Match Draw" : `${outcomeValue} Won!!`;
}, 2500)

    });
});
