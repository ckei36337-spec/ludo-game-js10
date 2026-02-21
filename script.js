const board = document.getElementById("board");
const diceText = document.getElementById("dice");
const turnText = document.getElementById("turn");
const rollBtn = document.getElementById("rollBtn");


const path = [];

for (let i = 0; i < 100; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");

  
  if (i >= 40 && i < 60) {
    cell.classList.add("path");
    path.push(cell);
  }

  board.appendChild(cell);
}


const players = [
  { name: "RED", color: "red", position: -1 },
  { name: "BLUE", color: "blue", position: -1 }
];

let currentPlayer = 0;


players.forEach(player => {
  const token = document.createElement("div");
  token.classList.add("token", player.color);
  player.token = token;
});


rollBtn.onclick = () => {

  const dice = Math.floor(Math.random() * 6) + 1;
  diceText.textContent = "🎲 " + dice;

  movePlayer(dice);
};


function movePlayer(steps) {
  let player = players[currentPlayer];


  if (player.position === -1 && steps === 6) {
    player.position = 0;
    path[0].appendChild(player.token);
  }
  else if (player.position >= 0) {
    player.position += steps;

    if (player.position < path.length) {
      path[player.position].appendChild(player.token);
    } else {
      alert(player.name + " Wins!");
      location.reload();
    }
  }


  if (steps !== 6) {
    currentPlayer = (currentPlayer + 1) % players.length;
  }

  turnText.textContent =
    "Player: " + players[currentPlayer].name;
}