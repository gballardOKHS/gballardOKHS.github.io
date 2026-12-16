/* global $, sessionStorage */

$(document).ready(runProgram); // wait for the HTML / CSS elements of the page to fully load, then execute runProgram()

function runProgram() {
  ////////////////////////////////////////////////////////////////////////////////
  //////////////////////////// SETUP /////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // Constant Variables
  const FRAME_RATE = 60;
  const FRAMES_PER_SECOND_INTERVAL = 1000 / FRAME_RATE;
  const boardHeight = $("#board").height();
  const boardTop = 0;
  const boardWidth = $("#board").width();
  const boardLeft = 0;
  // Game Item Objects
  const leftPaddle = Paddle("#paddle1");
  const rightPaddle = Paddle("#paddle2");
  const ball = Ball("#ball");
  // one-time setup
  let interval = setInterval(newFrame, FRAMES_PER_SECOND_INTERVAL); // execute newFrame every 0.0166 seconds (60 Frames per second)
  $(document).on("keydown", handleKeydown); // change 'eventType' to the type of event you want to handle
  $(document).on("keyup", handleKeyup);
  ////////////////////////////////////////////////////////////////////////////////
  ///////////////////////// CORE LOGIC ///////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  /* 
  On each "tick" of the timer, a new frame is dynamically drawn using JavaScript
  by calling this function and executing the code inside.
  */
 // updates the frame
  function newFrame() {
    movePaddle();
    redrawPaddle();
    moveBall();
    redrawBall();
    resetBall();
    paddleCollisions();
    wallCollisions();
    updateScore();
  }

  /* 
  Called in response to events.
  */
  
  ////////////////////////////////////////////////////////////////////////////////
  ////////////////////////// HELPER FUNCTIONS ////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // creates an object for the paddle gameitems
  function Paddle(paddleId) {
    const paddleInstance = {};
    paddleInstance.id = paddleId;
    paddleInstance.height = $(paddleId).height();
    paddleInstance.width = $(paddleId).width();
    paddleInstance.x = parseFloat($(paddleId).css("left"));
    paddleInstance.y = parseFloat($(paddleId).css("right"));
    paddleInstance.speedX = 0;
    paddleInstance.speedY = 0;
    return paddleInstance;
  }

  // creates an object for the ball gameitem
  function Ball(ballId) {
    const ballInstance = {};
    ballInstance.id = ballId;
    ballInstance.height = $(ballId).height();
    ballInstance.width = $(ballId).width();
    ballInstance.x = parseFloat($(ballId).css("left"));
    ballInstance.y = parseFloat($(ballId).css("top"));
    ballInstance.speedX = -5;
    ballInstance.speedY = 5;
    return ballInstance;
  }

  // makes paddles move when keys are pressed
  function handleKeydown(event) {
    if (event.key === "w") {
      leftPaddle.speedY = -8;
    }
    if (event.key === "s") {
      leftPaddle.speedY = 8;
    }

    if (event.key === "ArrowUp") {
      rightPaddle.speedY = -8;
    }
    if (event.key === "ArrowDown") {
      rightPaddle.speedY = 8;
    }
  }
  // makes paddles stop moving when keys are released
  function handleKeyup(event) {
    if (event.key === "w") {
      leftPaddle.speedY = 0;
    }
    if (event.key === "s") {
      leftPaddle.speedY = 0;
    }

    if (event.key === "ArrowUp") {
      rightPaddle.speedY = 0;
    }
    if (event.key === "ArrowDown") {
      rightPaddle.speedY = 0;
    }
  }

  // updates the paddles' y position
  function movePaddle() {
    leftPaddle.y += leftPaddle.speedY;
    rightPaddle.y += rightPaddle.speedY;
  }

  // updates the html of the paddle
  function redrawPaddle() {
    $("#paddle1").css("top", leftPaddle.y);
    $("#paddle2").css("top", rightPaddle.y);
  }

  // keeps the paddles and ball within the bounds of the board
  function wallCollisions() {
   if (leftPaddle.y <= boardTop) {
    leftPaddle.y = boardTop;
    redrawPaddle();
   }
   if (leftPaddle.y + leftPaddle.height >= boardHeight) {
    leftPaddle.y = boardHeight - leftPaddle.height;
    redrawPaddle();
   }
   if (rightPaddle.y <= boardTop) {
    rightPaddle.y = boardTop;
    redrawPaddle();
   }
   if (rightPaddle.y + rightPaddle.height >= boardHeight) {
    rightPaddle.y = boardHeight - rightPaddle.height;
    redrawPaddle();
   }

   if (ball.y <= boardTop) {
    ball.speedY *= -1
   }
   if (ball.y + ball.height >= boardHeight) {
    ball.speedY *= -1
   }
  }

  // makes the ball bounce off of the paddles
  function paddleCollisions() {
    if (ball.x <= leftPaddle.x + leftPaddle.width && ball.y >= leftPaddle.y && ball.y + ball.height <= leftPaddle.y + leftPaddle.height) {
      ball.speedX *= -1;
    }
    if (ball.x + ball.width >= rightPaddle.x && ball.y >= rightPaddle.y && ball.y + ball.height <= rightPaddle.y + rightPaddle.height) {
      ball.speedX *= -1;
    }
  }

  // updates the balls x and y positions
  function moveBall() {
    ball.x += ball.speedX;
    ball.y += ball.speedY; 
  }

  // updates the ball position in the html
  function redrawBall() {
    $("#ball").css("left", ball.x);
    $("#ball").css("top", ball.y)
  }

  // makes the ball reset in the middle, when it goes too far left or right
  function resetBall() {
    if (ball.x + ball.width >= boardWidth || ball.x <= boardLeft) {
      ball.x = boardWidth / 2;
      ball.y = boardHeight / 2;
      ball.speedX *= -1;
      ball.speedY *= -1;
    }
  }

  // updates the score for each player
  function updateScore() {
    leftPaddle.points = 0;
    rightPaddle.points = 0;
     //If player 1 misses the ball//
    if (ball.x < leftPaddle.x) {
      leftPaddle.points--;
      rightPaddle.points++;
    }

    //if player 2 misses the ball//
    if (ball.x + ball.width > rightPaddle.x + rightPaddle.width) {
      leftPaddle.points++;
      rightPaddle.points--;
      if (rightPaddle.points < 0) {
        rightPaddle.points = 0;
      }
      $("#player1Score").text(leftPaddle.points);
      $("#player2Score").text(rightPaddle.points);
    }
  }

  function updateScore(scoreStr, change) {
  // 1. Convert string to a number (fallback to 0 if empty or invalid)
  const currentScore = Number(scoreStr) || 0;
  
  // 2. Add/subtract the change, clamping the minimum at 0
  const newScore = Math.max(0, currentScore + change);
  
  // 3. Return as a string
  return String(newScore);
}


  // stops the game
  function endGame() {
    // stop the interval timer
    clearInterval(interval);

    // turn off event handlers
    $(document).off();
  }
}
