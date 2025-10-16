
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// The game is designed to be lightweight and performant, using standard HTML5 Canvas and JavaScript features
// for broad browser compatibility. All assets are generated programmatically, so there is no need for
// an asset loading system.

const saveButton = document.getElementById('saveButton');
const loadButton = document.getElementById('loadButton');
const audioButton = document.getElementById('audioButton');


let score = 0;
let shapes = [];
let audioEnabled = true;


// Save and load functionality
saveButton.addEventListener('click', () => {
    localStorage.setItem('shapeDropperScore', score);
    console.log('Game saved');
});

loadButton.addEventListener('click', () => {
    const savedScore = localStorage.getItem('shapeDropperScore');
    if (savedScore) {
        score = parseInt(savedScore, 10);
        console.log('Game loaded');
    }
});

// Audio toggle
audioButton.addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    console.log('Audio enabled: ' + audioEnabled);
});

// Game loop
function gameLoop() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);



    // Draw score
    ctx.fillStyle = 'black';
    ctx.font = '24px Arial';
    ctx.fillText('Score: ' + score, 10, 30);

    // Update and draw shapes
    shapes.forEach((shape, index) => {
        shape.y += shape.speed;
        ctx.fillStyle = shape.color;
        ctx.fillRect(shape.x, shape.y, shape.size, shape.size);

        // Remove shapes that are off-screen
        if (shape.y > canvas.height) {
            shapes.splice(index, 1);
        }
    });

    requestAnimationFrame(gameLoop);
}

// Create a new shape every second
setInterval(() => {
    const size = Math.random() * 30 + 20;
    const x = Math.random() * (canvas.width - size);
    const speed = Math.random() * 2 + 1;
    const color = `hsl(${Math.random() * 360}, 50%, 50%)`;
    shapes.push({ x, y: 0, size, speed, color });
}, 1000);

// Click handler
canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    shapes.forEach((shape, index) => {
        if (x >= shape.x && x <= shape.x + shape.size &&
            y >= shape.y && y <= shape.y + shape.size) {
            shapes.splice(index, 1);
            score++;
            if (audioEnabled) {
                // Play a sound effect
                console.log('Shape clicked!');
            }
        }
    });
});


// Start the game loop
gameLoop();
