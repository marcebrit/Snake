//touch-control

let touchStartX = 0;
let touchStartY = 0;

//board

let blockSize = 25
let rows = 20
let cols = 20
let board
let context

//snake

let snakeX = blockSize * 5
let snakeY = blockSize * 5

let velocityX = 0;
let velocityY = 0;

let snakeBody = [1]

//food

let foodX
let foodY

//gameover

let gameOver = false;

window.onload = function () {
    if (gameOver) {
        return
    }
    board = document.getElementById("board");
    board.height = rows * blockSize;
    board.width = cols * blockSize;
    context = board.getContext("2d");

    placeFood();
    document.addEventListener("keydown", changeDirection);
    this.requestAnimationFrame(gameLoop)

    board.addEventListener("touchstart", handleTouchStart, { passive: false });
    board.addEventListener("touchend", handleTouchEnd, { passive: false });


}


let lastTime = 0
let speed = 12

function gameLoop(timeStamp) {
    if (!lastTime) lastTime = timeStamp
    const delta = timeStamp - lastTime

    if (delta > 1000 / speed) {
        update()
        lastTime = timeStamp
    }
    requestAnimationFrame(gameLoop)
}

requestAnimationFrame(gameLoop)

function update() {
    context.fillStyle = "black"
    context.fillRect(0, 0, board.width, board.height)

    context.fillStyle = "red"
    context.beginPath()
    context.arc(foodX + blockSize / 2, foodY + blockSize / 2, blockSize / 2, 0, Math.PI * 2)
    context.fill()
    let scoreCounter = document.getElementById("counter")


    if (snakeX == foodX && snakeY == foodY) {
        snakeBody.push([foodX, foodY])
        placeFood()
        let score = Number(scoreCounter.textContent)
        score++
        scoreCounter.textContent = score

    }

    for (let i = snakeBody.length - 1; i > 0; i--)
        snakeBody[i] = snakeBody[i - 1]

    if (snakeBody.length) {
        snakeBody[0] = [snakeX, snakeY]

    }

    context.fillStyle = "green"
    context.fillRect(snakeX, snakeY, blockSize, blockSize)
    snakeX += velocityX * blockSize;
    snakeY += velocityY * blockSize;

    for (let i = 0; i < snakeBody.length; i++)
        context.fillRect(snakeBody[i][0], snakeBody[i][1], blockSize, blockSize)

    if (snakeX < 0) {
        snakeX = (cols - 1) * blockSize
    } else if (snakeX >= cols * blockSize) {
        snakeX = 0
    }



    if (snakeY < 0) {
        snakeY = (rows - 1) * blockSize
    } else if (snakeY >= rows * blockSize) {
        snakeY = 0
    }

    for (let i = 1; i < snakeBody.length; i++)
        if (snakeX == snakeBody[i][0] && snakeY == snakeBody[i][1]) {
            gameOver = true;
            location.reload()
        }
}



function changeDirection(e) {
    if (e.repeat) {
        return
    }
    else if (e.code == "ArrowUp" && velocityY != 1) {
        velocityX = 0;
        velocityY = -1;
    }

    else if (e.code == "ArrowDown" && velocityY != -1) {
        velocityX = 0;
        velocityY = +1;

    }
    else if (e.code == "ArrowLeft" && velocityX != 1) {
        velocityX = -1;
        velocityY = 0;

    }
    else if (e.code == "ArrowRight" && velocityX != -1) {
        velocityX = +1;
        velocityY = 0;
    }


}

function handleTouchStart(e) {
    e.preventDefault();
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
}

function handleTouchEnd(e) {
    e.preventDefault();

    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    if (Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX > 0 && velocityX != -1) {
            velocityX = 1;
            velocityY = 0;
        } else if (diffX < 0 && velocityX != 1) {
            velocityX = -1;
            velocityY = 0;
        }
    }

    else {
        if (diffY > 0 && velocityY != -1) {
            velocityX = 0;
            velocityY = 1;
        } else if (diffY < 0 && velocityY != 1) {
            velocityX = 0;
            velocityY = -1;
        }
    }
}

function placeFood() {
    foodX = Math.floor(Math.random() * cols) * blockSize
    foodY = Math.floor(Math.random() * rows) * blockSize
}
