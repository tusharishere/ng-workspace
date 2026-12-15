import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  marks: number = 20;

  mycolor: string = "";
  myclass: string = ""; // Add this property
  b:boolean;
  country:string | null = null;
  cities:string[] = ["New Delhi", "Mumbai", "Banglore", "Hyderabad"];

  constructor() {
    if (this.marks >= 35) {
      this.mycolor = "green";
      this.myclass = "class1";
      this.b=true;
    } else {
      this.mycolor = "red";
      this.myclass = "class2";
      this.b=false;
    }
  }
}