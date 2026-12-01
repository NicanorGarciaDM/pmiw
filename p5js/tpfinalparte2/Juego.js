class Juego {  
  constructor() {
    this.pantalla = "instrucciones";
    this.instrucciones = new Instrucciones();
    this.creditos = new Creditos();
    this.reiniciar();
  }
  reiniciar() {
    this.fase = [];
    this.crearGuardias();
    this.crearJugador();
    this.contadorDeVidas = new ContadorVidas();
    this.contadorDeVueltas = new ContadorVueltas();
    this.dibujarBoton();
    this.mostrarCreditos = false;
    this.dibujarBotonMenu();
  }
  pantallas() {
    image(fondo, 0, 0, width, height);
    if (this.pantalla == "instrucciones") {
      this.instrucciones.dibujar();
    } else if (this.pantalla == "juego") {
      this.dibujar();
    }
  }
  mousePressed() {
    if (this.mostrarCreditos == true) {
      if (mouseX >= 300 && mouseX <= 500 && mouseY >= 345 && mouseY <= 385) {
        this.reiniciar();
        this.pantalla = "instrucciones";
      }
      return;
    }
    if (this.pantalla == "instrucciones") {
      if (mouseX >= 300 && mouseX <= 500 && mouseY >= 315 && mouseY <= 365) {
        this.pantalla = "juego";
    }
    return;
  }
    if (this.jugador.vida <= 0 || this.contadorDeVueltas.vueltas >= 5) {
      if (mouseX > 300 && mouseX < 500 && mouseY > 250 && mouseY < 300) {
        this.reiniciar();
      } else if (mouseX > 300 && mouseX < 500 && mouseY > 310 && mouseY < 360) {
        this.mostrarCreditos = true;
      }
    }
  }
  dibujar() {
    if (this.mostrarCreditos == true) {
      this.creditos.dibujar();
      this.dibujarBotonMenu();
    } else if (this.jugador.vida == 0) {
      this.derrota();
    } else if (this.contadorDeVueltas.vueltas >= 5) {
      this.victoria();
    } else {
      this.jugador.dibujar();
      if (keyIsDown(UP_ARROW)) {
        this.jugador.moverseArriba();
      }
      for (let i=0; i<this.guardias.length; i++) {
        this.guardias[i].dibujar();
      }
      if (keyIsDown(DOWN_ARROW)) {
        this.jugador.moverseAbajo();
      }  
      this.jugador.scrollingDerecha();
      this.detectarColisiones();
      this.contadorDeVidas.dibujar(this.jugador.vida);
      this.comprobarVuelta();
      this.contadorDeVueltas.dibujar();
    }
  }
  crearGuardias() {
    this.guardias = [];
    for (let i = 0; i < 4; i++) {
      let guardia = new Guardia();
      guardia.posX = 150 + i * 140 + random(0, 30);
      this.guardias.push(guardia);
    }
  }
  crearJugador() {
    this.jugador = new Jugador();
  }
  detectarColisiones() {
    for (let i=0; i<this.guardias.length; i++) {
      let guardia = this.guardias[i];
      if (guardia.colisiono == false &&
      this.jugador.posX < guardia.posX + 40 &&
      this.jugador.posX + 40 > guardia.posX &&
      this.jugador.posY < guardia.posY + 40 &&
      this.jugador.posY + 40 > guardia.posY) {
        this.jugador.vida -= 1;
        guardia.colisiono = true;
        guardia.posY = -100;
      }
    }
  }
  comprobarVuelta() {
    if (this.jugador.posX >= 800) {
      this.contadorDeVueltas.sumarVuelta();
      this.jugador.posX = 0;
      if (this.contadorDeVueltas.terminado() == false) {
        this.crearGuardias();
      }
    }
  }
  dibujarBoton() {
    fill(255);
    rect(300, 250, 200, 50);
    fill(0);
    textSize(20);
    textAlign(CENTER, CENTER);
    text("reiniciar?", 400, 275);
    fill(255);
    rect(300, 310, 200, 50);
    fill(0);
    text("creditos", 400, 335);
    textAlign(LEFT, BASELINE);
  }
  victoria() {
    image(fondoVictoria, 0, 0, width, height);
    fill(255);
    textSize(40);
    textAlign(CENTER, CENTER);
    text("GANASTE!", width/2, height/2);
    this.dibujarBoton();
  }
  derrota() {
    image(fondoDerrota, 0, 0, width, height);
    fill(255);
    textSize(40);
    textAlign(CENTER, CENTER);
    text("PERDISTE!", width/2, height/2);
    this.dibujarBoton();
  }
  dibujarBotonMenu() {
    push();
    fill(255);
    rect(300, 345, 200, 40);
    fill(0);
    textSize(20);
    textAlign(CENTER, CENTER);
    text("volver", 400, 365);
    pop();
  }
}
