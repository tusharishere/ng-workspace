import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  marks: number = 36;

  mycolor: string = "";
  myclass: string = ""; // Add this property

  constructor() {
    if (this.marks >= 35) {
      this.mycolor = "green";
      this.myclass = "class1";
    } else {
      this.mycolor = "red";
      this.myclass = "class2";
    }
  }
}