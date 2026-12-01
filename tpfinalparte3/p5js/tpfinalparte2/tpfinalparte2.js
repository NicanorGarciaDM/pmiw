let juego;
let spriteJugador;
let spriteGuardia;
let fondo;

function preload() {
  spriteJugador = loadImage("assets/jugador.png");
  spriteGuardia = loadImage("assets/guardia.png");
  fondo = loadImage("assets/fondo.png");
  fondoNoJuego = loadImage("assets/fondo2.png");
  fondoVictoria = loadImage("assets/victoria.png");
  fondoDerrota = loadImage("assets/derrota.png");
}

function setup() {
  createCanvas(800, 400);
  juego = new Juego();
}

function draw() {
  juego.pantallas();
}

function mousePressed() {
  juego.mousePressed();
}
