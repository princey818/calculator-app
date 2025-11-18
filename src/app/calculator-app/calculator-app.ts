import { Component } from '@angular/core';

@Component({
  selector: 'app-calculator-app',
  imports: [],
  templateUrl: './calculator-app.html',
  styleUrl: './calculator-app.css',
})
export class CalculatorApp {
currentInput: string = '';
result: string = '';

appendNumber(num:string){
this.currentInput +=num;
}

calculate(){
  try{
    this.result = eval(this.currentInput);
  }catch{
    this.result = 'Error';
  }
}

clear(){
  this.currentInput = '';
  this.result = '';
}




}
