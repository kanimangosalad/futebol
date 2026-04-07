

// SOCCER PITCH
const soccerPitch = document.getElementById('soccer-pitch');
const player_ball_proximitydisplayDiv = document.getElementById('player_ball_proximity-info');
const goalie_ball_proximitydisplayDiv = document.getElementById('goalie_ball_proximity-info');
const playerspeeddisplay = document.getElementById('playerspeeddisplay');


const soccerPitchWidth = soccerPitch.offsetWidth;
const soccerPitchHeight = soccerPitch.offsetHeight;
const playerSize = 50;



// PALI
const pali = document.getElementById('pali');
let paliposX = 250;
let paliposY = 0;
pali.style.left = paliposX + 'px';
pali.style.top = paliposY + 'px';








// BALL
const ball = document.getElementById('ball');
let ballposX = 350;
let ballposY = 350;
let ballvelX = 0.5;
let ballvelY = 0.5;
const ballSize = 50;

function moveBall() {
  ballposX += ballvelX;
  ballposY += ballvelY;
  ball.style.left = ballposX + 'px';
  ball.style.top = ballposY + 'px';
  requestAnimationFrame (moveBall);
}
moveBall();



function ballhitWall() {
    // Check for collision with right/left walls
    if (ballposX + ballSize >= soccerPitchWidth || ballposX <= 0) {
        ballvelX = -ballvelX;
    }
    // Check for collision with top/bottom walls
    if (ballposY + ballSize >= soccerPitchHeight || ballposY <= 0) {
        ballvelY = -ballvelY;
    }
    requestAnimationFrame(ballhitWall);
}
ballhitWall();



function ballDecceleration() {
    if (ballvelX > 0) {
      ballvelX -= balldeceleration; 
    }
    if (ballvelX < 0) {
      ballvelX += balldeceleration; 
    }
    if (ballvelY > 0) {
      ballvelY -= balldeceleration; 
    }
    if (ballvelY < 0) {
      ballvelY += balldeceleration; 
    }
    requestAnimationFrame(ballDecceleration);
}
const balldeceleration = 0.02;
ballDecceleration();











// GOALIE
const goalie = document.getElementById('goalie');

let goalieposX = 350;
let goalieposY = 50;

let goalievelX = 0;
let goalievelY = 0;

const goalieacceleration = 0.3;


function moveGoalie() {
    goalieposX += goalievelX;
    goalieposY += goalievelY;

    goalie.style.left = goalieposX + 'px';
    goalie.style.top = goalieposY + 'px';
    requestAnimationFrame(moveGoalie);
  }
moveGoalie();




// GOALIE-BALL PROXIMITY WRITE
let goalie_ball_proximitywriteanimation;
let goalie_ball_proximitywriteanimationisRunning = false;
let goalie_ball_proximity;

function goalie_ball_proximitywriteFunction () {
  const goalieRect = goalie.getBoundingClientRect();
  const ballRect = ball.getBoundingClientRect();
  const goaliecenterX = goalieRect.left + goalieRect.width / 2;
  const ballcenterX = ballRect.left + ballRect.width / 2;
  const goaliecenterY = goalieRect.top + goalieRect.height / 2;
  const ballcenterY = ballRect.top + ballRect.height / 2;
  const xdiff = goaliecenterX - ballcenterX;
  const ydiff = goaliecenterY - ballcenterY;
  goalie_ball_proximity = Math.hypot(xdiff, ydiff);
  goalie_ball_proximitydisplayDiv.textContent = `${goalie_ball_proximity}`;
  goalie_ball_proximitywriteanimation = requestAnimationFrame(goalie_ball_proximitywriteFunction);
}
function startgoalie_ball_proximityWrite() {
  if (!goalie_ball_proximitywriteanimationisRunning) {
      goalie_ball_proximitywriteanimation = requestAnimationFrame(goalie_ball_proximitywriteFunction);
  goalie_ball_proximitywriteanimationisRunning = true;
  }
}
function stopgoalie_ball_proximityWrite () {
  if (goalie_ball_proximitywriteanimationisRunning) {
    goalie_ball_proximitywriteanimationisRunning = false;
  }
}
startgoalie_ball_proximityWrite();








// PLAYER
const player = document.getElementById('player');
let playerposX = 150;
let playerposY = 150;

let playerspeedX = 0;
let playerspeedY = 0;

const playeracceleration = 0.3;

// PLAYER-BALL PROXIMITY WRITE
let player_ball_proximitywriteanimation;
let player_ball_proximitywriteanimationisRunning = false;

function player_ball_proximitywriteFunction () {
  const playerRect = player.getBoundingClientRect();
  const ballRect = ball.getBoundingClientRect();
  const playercenterX = playerRect.left + playerRect.width / 2;
  const ballcenterX = ballRect.left + ballRect.width / 2;
  const playercenterY = playerRect.top + playerRect.height / 2;
  const ballcenterY = ballRect.top + ballRect.height / 2;
  const xdiff = playercenterX - ballcenterX;
  const ydiff = playercenterY - ballcenterY;
  const player_ball_proximity = Math.hypot(xdiff, ydiff);
  player_ball_proximitydisplayDiv.textContent = `${player_ball_proximity}`;
  player_ball_proximitywriteanimation = requestAnimationFrame(player_ball_proximitywriteFunction);
}
function startplayer_ball_proximityWrite() {
  if (!player_ball_proximitywriteanimationisRunning) {
      player_ball_proximitywriteanimation = requestAnimationFrame(player_ball_proximitywriteFunction);
  player_ball_proximitywriteanimationisRunning = true;
  }
}
function stopplayer_ball_proximityWrite () {
  if (player_ball_proximitywriteanimationisRunning) {
    player_ball_proximitywriteanimationisRunning = false;
  }
}
startplayer_ball_proximityWrite();



// PLAYER SPEED
var playerspeed;
function playerSpeed () {
  playerspeed = Math.hypot(playerspeedX, playerspeedY);
  playerspeeddisplay.textContent = `playerspeed: ${playerspeed}`;
  requestAnimationFrame(playerSpeed);
}
playerSpeed();









// PLAYER ANIMATION 
function playerAnimation() {
const runningplayerimageright = 'stickmanrunningright.gif';
const runningplayerimageleft  = 'stickmanrunningleft.gif';
const mbappeimage = 'MBAPPE.JPG';

if(playerspeed > 0.1 && playerspeedX > 0) { 
player.innerHTML = `<img src="${runningplayerimageright}" width="50" height="50">`
} else {


  if (playerspeed > 0.1 && playerspeedX < 0) {

player.innerHTML = `<img src="${runningplayerimageleft}" width="50" height="50">`

  } else {

player.innerHTML = `<img src= &&"${mbappeimage}" width="50" height="50">`
  }

}
requestAnimationFrame(playerAnimation);

}
playerAnimation();




// PLAYER MOVEMENT

// Track keydown state
let rightPressed = false;
let leftPressed = false;

let upPressed = false;
let downPressed = false;




// RIGHT ARROW
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') rightPressed = true;
  });

document.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowRight') {
      rightPressed = false;
    }
  });

// LEFT ARROW
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') leftPressed = true;
  });

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft') {
      leftPressed = false;
    }
  });

// UP ARROW
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') upPressed = true;
  });

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowUp') {
      upPressed = false;
    }
  });

// DOWN ARROW
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') downPressed = true;
  });

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowDown') {
      downPressed = false;
    }
  });




function movePlayer() {
    if (rightPressed) {
      playerspeedX += playeracceleration; 
    }  
    if (leftPressed) {
      playerspeedX -= playeracceleration; 
    }    
    if (upPressed) {
      playerspeedY -= playeracceleration; 
    }    
    if (downPressed) {
      playerspeedY += playeracceleration; 
    }
    playerposX += playerspeedX;
    playerposY += playerspeedY;

    player.style.left = playerposX + 'px';
    player.style.top = playerposY + 'px';
    requestAnimationFrame(movePlayer);
  }
movePlayer(); // Start loop



function playerhitWall() {
    // Check for collision with right/left walls
    if (playerposX + playerSize >= soccerPitchWidth || playerposX <= 0) {
        playerspeedX = -playerspeedX / 4;
    }
    // Check for collision with top/bottom walls
    if (playerposY + playerSize >= soccerPitchHeight || playerposY <= 0) {
        playerspeedY = -playerspeedY / 4;
    }
    requestAnimationFrame(playerhitWall);
}
playerhitWall();




function playerDecceleration() {
    if (playerspeedX > 0) {
      playerspeedX -= playerdeceleration; 
    }
    if (playerspeedX < 0) {
      playerspeedX += playerdeceleration; 
    }
    if (playerspeedY > 0) {
      playerspeedY -= playerdeceleration; 
    }
    if (playerspeedY < 0) {
      playerspeedY += playerdeceleration; 
    }
    requestAnimationFrame(playerDecceleration);
}
const playerdeceleration = 0.01;
playerDecceleration();







// DISPLAY PLAYER VELOCITY
const playerspeedXdisplay = document.getElementById('playerspeedXdisplay');
const playerspeedYdisplay = document.getElementById('playerspeedYdisplay');
let displayPlayervelanimation;
let displayPlayervelanimationisRunning = false;
function displayPlayervel () {
  playerspeedXdisplay.textContent = `${playerspeedX}`;
  playerspeedYdisplay.textContent = `${playerspeedY}`;
  displayPlayervelanimation = requestAnimationFrame(displayPlayervel);
}
// Function to start the animation
function startdisplayPlayervel() {
  if (!displayPlayervelanimationisRunning) {
    displayPlayervelanimation = requestAnimationFrame(displayPlayervel);
    displayPlayervelanimationisRunning = true;
  }
}
// Function to stop the animation
function stopdisplayPlayervel() {
  if (displayPlayervelanimationisRunning) {
    cancelAnimationFrame(displayPlayervelanimation);
    displayPlayervelanimationisRunning = false;
  }
}
startdisplayPlayervel();












function ballpossession() {
  // Check player_ball_proximity
  const player_ball_proximityreadtext = player_ball_proximitydisplayDiv.innerText;
  const player_ball_proximityreadnum = Number(player_ball_proximityreadtext);

  if (player_ball_proximityreadnum <50) {
        ballposX = playerposX;
      ballposY = playerposY;  
  }


  // Check goalie_ball_proximity
  const goalie_ball_proximityreadtext = goalie_ball_proximitydisplayDiv.innerText;
  const goalie_ball_proximityreadnum = Number(goalie_ball_proximityreadtext);
  if (goalie_ball_proximityreadnum <50) {
        ballposX = goalieposX;
      ballposY = goalieposY;  
  }

ballpossessionAnimation = requestAnimationFrame(ballpossession);
}


// Function to start the animation
let ballpossessionanimationisRunning = false;
function startballpossession() {
  if (!ballpossessionanimationisRunning) {
    ballpossessionAnimation = requestAnimationFrame(ballpossession);
    ballpossessionanimationisRunning = true;
  }
}
startballpossession();

// Function to stop the animation
function stopballpossession() {
  if (ballpossessionanimationisRunning) {
    cancelAnimationFrame(ballpossessionAnimation);
    ballpossessionanimationisRunning = false;
  }
}




// DEDELA IBHOLA BUTTON D
let dedelibholaPressed = false;
document.addEventListener('keydown', (e) => {
    if (e.key === 'd') dedelibholaPressed = true;

  });
document.addEventListener('keyup', (e) => {
    if (e.key === 'd') {
      dedelibholaPressed = false; 
    }
  });

function dedeliBhola() {
if (dedelibholaPressed) {
  stopballpossession();
} else {
  startballpossession();
}
    requestAnimationFrame(dedeliBhola);
}
dedeliBhola();





// SHOOT THE BALL BUTTON S
let shootPressed = false;
document.addEventListener('keydown', (e) => {
    if (e.key === 's') shootPressed = true;
  });
document.addEventListener('keyup', (e) => {
    if (e.key === 's') {
      shootPressed = false;
    }
  });




// READ GOALIE VELOCITY
function goalie_shoot() {
    const ballvelXtext = playerspeedXdisplay.innerText;
    const ballvelYtext = playerspeedYdisplay.innerText;
    const min = -20;
    const max = 20;
    ballvelX = Math.random() * (max - min) + min;
    ballvelY = 20;
}




// READ PLAYER VELOCITY
function readPlayervel_shoot() {
    const ballvelXtext = playerspeedXdisplay.innerText;
    const ballvelYtext = playerspeedYdisplay.innerText;
    ballvelX = Number(ballvelXtext) * 5;
    ballvelY = Number(ballvelYtext) * 5;
}



// SHOOT BALL
function shootBall () {

  const player_ball_proximityreadtext = player_ball_proximitydisplayDiv.innerText;
  const player_ball_proximityreadnum = Number(player_ball_proximityreadtext);
  if (player_ball_proximityreadnum <50) { // FOR THE PLAYER

    if (shootPressed) {
      stopballpossession();
      stopdisplayPlayervel();
      readPlayervel_shoot();
      setTimeout(startdisplayPlayervel(), 1000);
    }

  }


  if (goalie_ball_proximity <50) { // FOR THE GOALIE
    if (shootPressed) {
      stopballpossession();
      stopdisplayPlayervel();
      goalie_shoot();
      setTimeout(startdisplayPlayervel(), 1000);
    }

  }


    requestAnimationFrame(shootBall);
}
shootBall();










