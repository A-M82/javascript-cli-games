const playerMove = process.argv[2];

const moves = ["rock", "paper", "scissors"];

if (!moves.includes(playerMove)) {
  console.log("Please enter: rock, paper, or scissors");
} else {
  const randomNumber = Math.floor(Math.random() * 3);
  const computerMove = moves[randomNumber];

  console.log("You chose: " + playerMove);
  console.log("Computer chose: " + computerMove);

  if (playerMove === computerMove) {
    console.log("Draw!");
  } else if (
    (playerMove === "rock" && computerMove === "scissors") ||
    (playerMove === "paper" && computerMove === "rock") ||
    (playerMove === "scissors" && computerMove === "paper")
  ) {
    console.log("You win!");
  } else {
    console.log("You lose!");
  }
}