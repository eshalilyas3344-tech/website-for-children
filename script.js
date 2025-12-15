// Game Variables
let playerPosition = { x: 50, y: 50 };
let codeSequence = [];

// Start Learning Function
function startLearning() {
    alert("🎉 Welcome to CodeMagic! Let's start our coding adventure!");
    // You can redirect to courses page here
}

function showGames() {
    document.getElementById('games').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Course Functions
function openCourse(courseName) {
    const courses = {
        'variables': '📦 Variables Magic Course - Learn to store data like a wizard!',
        'loops': '🔄 Loop Spells Course - Master repetition magic!', 
        'conditions': '🎯 Condition Magic Course - Make smart decisions!'
    };
    
    alert(`Opening: ${courses[courseName]}`);
    // You can implement actual course opening here
}

// Code Block Functions
function addCode(command) {
    const codeArea = document.getElementById('code-area');
    const codeElement = document.createElement('div');
    codeElement.className = 'code-line';
    codeElement.textContent = command;
    codeElement.onclick = function() {
        this.remove();
        codeSequence = codeSequence.filter(cmd => cmd !== command);
    };
    
    codeArea.appendChild(codeElement);
    codeSequence.push(command);
}

function clearCode() {
    const codeArea = document.getElementById('code-area');
    codeArea.innerHTML = '';
    codeSequence = [];
    resetPlayer();
}

function resetPlayer() {
    playerPosition = { x: 50, y: 50 };
    updatePlayerPosition();
}

function updatePlayerPosition() {
    const player = document.getElementById('player');
    player.style.left = playerPosition.x + 'px';
    player.style.bottom = playerPosition.y + 'px';
}

// Movement Functions
function moveRight() {
    playerPosition.x += 50;
    if (playerPosition.x > 350) playerPosition.x = 350;
    updatePlayerPosition();
}

function moveLeft() {
    playerPosition.x -= 50;
    if (playerPosition.x < 50) playerPosition.x = 50;
    updatePlayerPosition();
}

function moveUp() {
    playerPosition.y += 50;
    if (playerPosition.y > 350) playerPosition.y = 350;
    updatePlayerPosition();
}

function moveDown() {
    playerPosition.y -= 50;
    if (playerPosition.y < 50) playerPosition.y = 50;
    updatePlayerPosition();
}

// Run Code Function
function runCode() {
    if (codeSequence.length === 0) {
        alert("❌ Please add some code blocks first!");
        return;
    }
    
    resetPlayer();
    
    let i = 0;
    const executeNext = () => {
        if (i >= codeSequence.length) {
            checkWinCondition();
            return;
        }
        
        const command = codeSequence[i];
        alert(`Executing: ${command}`);
        
        switch(command) {
            case 'moveRight()': moveRight(); break;
            case 'moveLeft()': moveLeft(); break;
            case 'moveUp()': moveUp(); break;
            case 'moveDown()': moveDown(); break;
        }
        
        i++;
        setTimeout(executeNext, 1000);
    };
    
    executeNext();
}

function checkWinCondition() {
    // Simple win condition - if player reaches near target
    if (playerPosition.x > 250 && playerPosition.y > 250) {
        alert("🎉 CONGRATULATIONS! You completed the level! You're a coding wizard! 🧙‍♂️");
        
        // Celebration effects
        document.body.style.background = 'linear-gradient(135deg, #ffd700, #ff6b6b, #4ecdc4)';
        setTimeout(() => {
            document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }, 2000);
    } else {
        alert("💫 Good try! The wizard needs to reach the treasure! Try different code!");
    }
}

// Drag and Drop functionality
document.addEventListener('DOMContentLoaded', function() {
    const codeBlocks = document.querySelectorAll('.code-block');
    const codeArea = document.getElementById('code-area');
    
    codeBlocks.forEach(block => {
        block.addEventListener('dragstart', function(e) {
            e.dataTransfer.setData('text/plain', this.textContent);
        });
    });
    
    codeArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.style.background = 'rgba(78, 205, 196, 0.2)';
    });
    
    codeArea.addEventListener('dragleave', function() {
        this.style.background = '';
    });
    
    codeArea.addEventListener('drop', function(e) {
        e.preventDefault();
        this.style.background = '';
        const command = e.dataTransfer.getData('text/plain');
        addCode(command);
    });
});

// Initialize player position
document.addEventListener('DOMContentLoaded', function() {
    updatePlayerPosition();
});