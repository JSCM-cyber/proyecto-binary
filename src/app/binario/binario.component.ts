import { Component } from '@angular/core';

@Component({
  selector: 'app-binario',
  templateUrl: './binario.component.html',
  styleUrls: ['./binario.component.css']
})
export class BinarioComponent {

  nivelActual: number = 1; // 1 = Introducción, 2 = Práctica, 3 = Desafío

  // --- PRÁCTICA ---
  binario: string = '';
  decimal: number | null = null;

  convertirADecimal() {
    if (/^[01]+$/.test(this.binario)) {
      this.decimal = parseInt(this.binario, 2);
    } else if (this.binario.trim() === '') {
      this.decimal = null;
    } else {
      this.decimal = NaN;
    }
  }

  // --- DESAFÍO ---
  numeroDesafio: number = 0;
  respuestaUsuario: string = '';
  mensajeDesafio: string = '';
  puntaje: number = 0;
  totalPreguntas: number = 5;
  preguntasRespondidas: number = 0;
  juegoTerminado: boolean = false;

  iniciarDesafio() {
    this.nivelActual = 3;
    this.puntaje = 0;
    this.preguntasRespondidas = 0;
    this.juegoTerminado = false;
    this.generarPregunta();
  }

  generarPregunta() {
    this.numeroDesafio = Math.floor(Math.random() * 31); // números del 0 al 30
    this.respuestaUsuario = '';
    this.mensajeDesafio = '';
  }

  verificarRespuesta() {
  const correcta = this.numeroDesafio.toString(2);
  this.preguntasRespondidas++;

  if (this.respuestaUsuario === correcta) {
    this.puntaje++;
    this.mensajeDesafio = `✅ ¡Correcto! ${this.numeroDesafio} en binario es ${correcta}`;
    this.efectoVisual('correcto');
  } else {
    this.mensajeDesafio = `❌ Incorrecto. ${this.numeroDesafio} en binario es ${correcta}`;
    this.efectoVisual('incorrecto');
  }

  if (this.preguntasRespondidas < this.totalPreguntas) {
    setTimeout(() => this.generarPregunta(), 1500);
  } else {
    setTimeout(() => this.juegoTerminado = true, 1500);
  }
}


  // --- NAVEGACIÓN ENTRE NIVELES ---
  siguienteNivel() {
    if (this.nivelActual < 3) this.nivelActual++;
  }

  reiniciarJuego() {
    this.nivelActual = 1;
    this.binario = '';
    this.decimal = null;
  }
  
  isNaN(value: any): boolean {
  return Number.isNaN(value);
}
get valorDecimalParcial(): number[] {
  return this.binario
    .split('')
    .reverse()
    .map((b, i) => b === '1' ? Math.pow(2, i) : 0);
}
mensajeMini1: string = '';

evaluarBit(posicion: number) {
  this.mensajeMini1 = (posicion === 4)
    ? '✅ Correcto: el bit 2⁴ = 16'
    : '❌ No, intenta de nuevo';
}
bitsSeleccionables = [
  { valor: 1, activo: false },
  { valor: 2, activo: false },
  { valor: 4, activo: false }
];
mensajeMini2: string = '';

toggleBit(i: number) {
  this.bitsSeleccionables[i].activo = !this.bitsSeleccionables[i].activo;
  const suma = this.bitsSeleccionables
    .filter(b => b.activo)
    .reduce((acc, b) => acc + b.valor, 0);
  this.mensajeMini2 = suma === 5
    ? '✅ Correcto, 4+1 = 5 en binario es 101'
    : `Suma actual: ${suma}`;
}
expresionBinaria(): string {
  if (!this.binario || !/^[01]+$/.test(this.binario)) return '';
  return this.binario
    .split('')
    .reverse()
    .map((b, i) => `${b}×2^${i}`)
    .join(' + ');
}
efectoVisual(tipo: 'correcto' | 'incorrecto') {
  const terminal = document.querySelector('.terminal');
  if (terminal) {
    terminal.classList.add(tipo === 'correcto' ? 'flash-correcto' : 'flash-incorrecto');
    setTimeout(() => {
      terminal.classList.remove('flash-correcto', 'flash-incorrecto');
    }, 800);
  }
}
}