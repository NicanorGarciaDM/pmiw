// explicación del codigo: https://youtu.be/aNtCeOXYqm0

let juego;
let spriteJugador;
let spriteGuardia;
let fondo;
let instrucciones;
let pantalla = "instrucciones";
let creditos;

function preload() {
  spriteJugador = loadImage("assets/jugador.png");
  spriteGuardia = loadImage("assets/guardia.png");
  fondo = loadImage("assets/fondo.png");
}

function setup() {
  createCanvas(800, 400);
  juego = new Juego();
  instrucciones = new Instrucciones();
  creditos = new Creditos();
}

function draw() {
  image(fondo, 0, 0, 800, 400);
  if (pantalla == "instrucciones") {
    instrucciones.dibujar();
  } else if (pantalla == "juego") {
    image(fondo, 0, 0, 800, 400);
    juego.dibujar();
  } else if (pantalla == "creditos") {
    creditos.dibujar();
  }
}

function mousePressed() {
  if (juego.jugador.vida <= 0 ||
      juego.contadorDeVueltas.vueltas >= 5) {

    if (mouseX > 300 && mouseX < 500 && mouseY > 250 && mouseY < 300) {

      juego = new Juego();
    }
    else if (mouseX > 300 && mouseX < 500 && mouseY > 310 && mouseY < 360) {
      juego.mostrarCreditos = true;
    }
  }
}
function keyPressed() {
  if (pantalla == "instrucciones" && keyCode == ENTER) {
    pantalla = "juego";
  }
}
