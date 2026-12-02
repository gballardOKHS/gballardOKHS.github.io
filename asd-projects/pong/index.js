/* global $, sessionStorage */

$(document).ready(runProgram); // wait for the HTML / CSS elements of the page to fully load, then execute runProgram()

function runProgram() {
  ////////////////////////////////////////////////////////////////////////////////
  //////////////////////////// SETUP /////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // Constant Variables
  const FRAME_RATE = 60;
  const FRAMES_PER_SECOND_INTERVAL = 1000 / FRAME_RATE;
  const boardHeight = $("board").height();
  const boardTop = 0;
  // Game Item Objects
  const leftPaddle = Paddle("paddle1");
  const rightPaddle = Paddle("paddle2");
  // one-time setup
  setInterval(newFrame, 60); // execute newFrame every 0.0166 seconds (60 Frames per second)
  $(document).on("keydown", handleKeydown); // change 'eventType' to the type of event you want to handle
  $(document).on("keyup", handleKeyup);
  ////////////////////////////////////////////////////////////////////////////////
  ///////////////////////// CORE LOGIC ///////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  /* 
  On each "tick" of the timer, a new frame is dynamically drawn using JavaScript
  by calling this function and executing the code inside.
  */
  function newFrame() {
    movePaddle();
    redrawPaddle();
    wallCollisions();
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
    paddleInstance.bottom = paddleInstance.y + paddleInstance.height;
    return paddleInstance;
  }

  // makes paddles move when keys are pressed
  function handleKeydown(event) {
    if (event.key === "w") {
      leftPaddle.speedY = -5;
    }
    if (event.key === "s") {
      leftPaddle.speedY = 5;
    }

    if (event.key === "ArrowUp") {
      rightPaddle.speedY = -5;
    }
    if (event.key === "ArrowDown") {
      rightPaddle.speedY = 5;
    }
  }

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

  function movePaddle() {
    leftPaddle.y += leftPaddle.speedY;
    leftPaddle.x += leftPaddle.speedX;
    rightPaddle.y += rightPaddle.speedY;
    rightPaddle.x += rightPaddle.speedX;
  }

  function redrawPaddle() {
    $("paddle1").css("top", leftPaddle.y);
    $("paddle1").css("left", leftPaddle.x);
    $("paddle2").css("top", rightPaddle.y);
    $("paddle2").css("left", rightPaddle.x);
  }

  function wallCollisions() {
    if (leftPaddle.bottom >= boardHeight) {
      leftPaddle.y = boardHeight - leftPaddle.height;
      redrawPaddle();
    }
    if (leftPaddle.y <= boardTop) {
      leftPaddle.y = boardTop;
      redrawPaddle();
    }
    if (rightPaddle.bottom >= boardHeight) {
      rightPaddle.y = boardHeight - rightPaddle.height;
      redrawPaddle();
    }
    if (rightPaddle.y <= boardTop) {
      rightPaddle.y = boardTop;
      redrawPaddle();
    }
  }

  function endGame() {
    // stop the interval timer
    clearInterval(interval);

    // turn off event handlers
    $(document).off();
  }
}
