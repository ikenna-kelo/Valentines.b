const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const questionContainer = document.getElementById("questionContainer");
const resultContainer = document.getElementById("resultContainer");
const mainContainer = document.getElementById("mainContainer");

const flowers = [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Flower_poster_2.jpg/320px-Flower_poster_2.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Flower_in_the_garden.jpg/320px-Flower_in_the_garden.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Flower_in_India.jpg/320px-Flower_in_India.jpg"
];

function addFlower() {
    const garden = document.getElementById("flowerGarden");

    // Pick a random flower image
    const img = document.createElement("img");
    img.src = flowers[Math.floor(Math.random() * flowers.length)];
    img.alt = "Flower";
    img.className = "flower";

    // Add the flower to the garden
    garden.appendChild(img);
}


noBtn.addEventListener("mouseover", () => {
    const maxX = mainContainer.clientWidth - noBtn.clientWidth;
    const maxY = mainContainer.clientHeight - noBtn.clientHeight;


    const newX = Math.floor(Math.random() * maxX);
    const newY = Math.floor(Math.random() * maxY);

    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
});

yesBtn.addEventListener("click", () => {
    questionContainer.style.display = "none";
    resultContainer.style.display = "block";
    flower({
        particleCount: 300,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#ff0a54', '#df7838ff', '#c6ff70ff', '#86f584ff', '#fdfdfdff', '#3d38daff', 'lavender']
    });

    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff0a54', '#ff477e', '#ff7096', '#ff85a1', '#fbb1b9', '#f9bec7']
    });

    // Add flowers
    for (let i = 0; i < 5; i++) {
        addFlower();
    }
});