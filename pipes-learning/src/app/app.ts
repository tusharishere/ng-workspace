import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pipes-learning');
  city:string = "Hyderabad";
  salary:number= 752487500;
  n:number=0.72;
  person:object = {firstname:"Adam",lastname:"Smith"};
  dt:Date = new Date();
}
