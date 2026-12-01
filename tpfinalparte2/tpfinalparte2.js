let juego;
let spriteJugador;
let spriteGuardia;
let fondo;

function preload() {
  spriteJugador = loadImage("assets/jugador.png");
  spriteGuardia = loadImage("assets/guardia.png");
  fondo = loadImage("assets/fondo.png");
}

function setup() {
  createCanvas(800, 400);
  juego = new Juego();
}

function draw() {
  juego.draw();
}

function mousePressed() {
  juego.mousePressed();
}

function keyPressed() {
  juego.keyPressed();
}
