class Instrucciones {  
  constructor() {
    this.texto;
    this.colorete;
  }
  dibujar() {
    background(0);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(35);
    text("INSTRUCCIONES", 400, 80);
    textSize(20);
    text("Esquiva a los guardias", 400, 160);
    text("Flecha ARRIBA: subir", 400, 200);
    text("Flecha ABAJO: bajar", 400, 230);
    text("Completa 5 vueltas para ganar", 400, 270);
    textSize(24);
    text("Presiona la tecla ENTER para empezar!", 400, 340);
    textAlign(LEFT, BASELINE);
  }
}
