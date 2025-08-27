const socket = new WebSocket("ws://localhost:3000");

let players: { id: string; x: number; y: number }[] = [];
let myId: string | null = null;

socket.onopen = () => {
  console.log("Connecté au serveur !");
  console.log(myId)
};

// Réception messages serveur
socket.onmessage = (event) => {
  const data = JSON.parse(event.data);

  if (data.type === "state") {
    players = data.players;
  }
};

// Envoi inputs
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") socket.send(JSON.stringify({ type: "move", dir: "up" }));
  if (e.key === "ArrowDown") socket.send(JSON.stringify({ type: "move", dir: "down" }));
  if (e.key === "ArrowLeft") socket.send(JSON.stringify({ type: "move", dir: "left" }));
  if (e.key === "ArrowRight") socket.send(JSON.stringify({ type: "move", dir: "right" }));
});

// Rendu graphique
const canvas = document.getElementById("game") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const p of players) {
    ctx.fillStyle = "red";
    ctx.fillRect(p.x, p.y, 30, 30);
  }

  requestAnimationFrame(loop);
}
loop();
