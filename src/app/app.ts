import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CalculatorApp } from "./calculator-app/calculator-app";

@Component({
  selector: 'app-root',
  imports: [CalculatorApp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('calculator-app');
}
