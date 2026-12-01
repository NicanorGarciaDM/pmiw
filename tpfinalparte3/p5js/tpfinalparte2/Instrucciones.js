class Instrucciones {  
  constructor() {
    this.texto;
    this.colorete;
  }
  dibujar() {
    image(fondoNoJuego, 0, 0, width, height)
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(35);
    text("INSTRUCCIONES", 400, 80);
    textSize(20);
    text("Esquiva a los guardias", 400, 160);
    text("Flecha ARRIBA: subir", 400, 200);
    text("Flecha ABAJO: bajar", 400, 230);
    text("Completa 5 vueltas para ganar", 400, 270);
    textSize(24);
    fill(255);
    rect(300, 315, 200, 50);
    fill(0);
    textSize(24);
    text("jugar", 400, 340);
    textAlign(LEFT, BASELINE);
  }
}
