class Creditos {
  constructor() {
    this.posX = 400;
    this.posY = 75;
    this.texto = [];
    this.colorete = color(225);
  }
  dibujar() {
    background(0);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(35);
    text("CREDITOS", 400, 80);
    textSize(20);
    text("Alumnos: Santiago Casado - Nicanor Garcia", 400, 160);
    text("Profesor: Leonardo Garay", 400, 200);
    text("PMIW", 400, 230);
    text("Comision 5", 400, 270);
    textAlign(LEFT, BASELINE);
  }
}
