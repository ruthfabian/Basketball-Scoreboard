let homeScore = 0;
let guestScore = 0;

let homeDisplay = document.getElementById("home-score");
let guestDisplay = document.getElementById("guest-score");

console.log(guestScore)

function add1PointHome() {
  homeScore += 1;
  homeDisplay.textContent = homeScore;

  changeColour()
}

function add2PointsHome() {
  homeScore += 2;
  homeDisplay.textContent = homeScore;

  changeColour()
}

function add3PointsHome() {
  homeScore += 3;
  homeDisplay.textContent = homeScore;

  changeColour()
}

function add1PointGuest() {
  guestScore += 1;
  guestDisplay.textContent = guestScore;

  changeColour()
}

function add2PointsGuest() {
   guestScore += 2;
   guestDisplay.textContent = guestScore;

   changeColour()
}

function add3PointsGuest() {
   guestScore += 3;
   guestDisplay.textContent = guestScore;

   changeColour()
}

function startNewGame() {
  homeScore = 0;
  guestScore = 0;
  homeDisplay.textContent = homeScore;
  guestDisplay.textContent = guestScore;

  changeColour()
}

function changeColour() {
  if (homeScore > guestScore) {
  homeDisplay.style.color = "magenta";
  guestDisplay.style.color = "white";
} else if(guestScore > homeScore) {
  guestDisplay.style.color ="magenta";
  homeDisplay.style.color = "white";
} else{
  guestDisplay.style.color ="white";
  homeDisplay.style.color = "white"


}

}
