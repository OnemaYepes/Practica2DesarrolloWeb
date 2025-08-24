import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  pos1 = 0;
  pos2 = 0;
  goal = 500;
  isPlaying = false;

  name1 = '';
  name2 = '';

  health1 = 100;
  health2 = 100;
  damage = 20;

  instructions = '';
  countdown = '';
  winnerText = '';
  showFinal = false;

  ngOnInit() {
    this.setupGame();
  }

  setupGame() {
    this.name1 = prompt("Nombre del Guerrero 1 (tecla A):", "Guerrero 1") || "Guerrero 1";
    this.name2 = prompt("Nombre del Guerrero 2 (tecla P):", "Guerrero 2") || "Guerrero 2";

    this.instructions = `¡Prepárense para la batalla, ${this.name1} y ${this.name2}!<br>
    ¡${this.name1} presiona la tecla A y ${this.name2} presiona la tecla P para atacar!`;

    this.startGame();
  }

  startGame() {
    this.isPlaying = false;
    this.pos1 = 0;
    this.pos2 = 0;
    this.startCountdown();
  }

  startCountdown() {
    let counter = 3;
    this.countdown = `Comienza en: ${counter}`;
    const interval = setInterval(() => {
      counter--;
      this.countdown = `Comienza en: ${counter}`;
      if (counter === 0) {
        clearInterval(interval);
        this.countdown = "¡AHORA!";
        this.isPlaying = true;
        setTimeout(() => this.countdown = '', 500);
      }
    }, 1000);
  }

  checkWin(player: string) {
    this.isPlaying = false;

    if (player === this.name1) {
      this.health2 -= this.damage;
    } else {
      this.health1 -= this.damage;
    }

    if (this.health1 <= 0 || this.health2 <= 0) {
      this.showFinalWinner();
    } else {
      setTimeout(() => this.startGame(), 2000);
    }
  }

  showFinalWinner() {
    this.showFinal = true;
    this.winnerText = this.health1 <= 0 ? `¡${this.name2} ha ganado!` : `¡${this.name1} ha ganado!`;
  }

  restartGame() {
    location.reload();
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (!this.isPlaying) return;

    if (event.key === "a") {
      this.pos1 += 10;
      if (this.pos1 >= this.goal) this.checkWin(this.name1);
    } else if (event.key === "p") {
      this.pos2 += 10;
      if (this.pos2 >= this.goal) this.checkWin(this.name2);
    }
  }
}