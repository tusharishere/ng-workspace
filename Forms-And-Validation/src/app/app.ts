import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Forms-And-Validation');
  bookname:string = "";
  bookprice:string="";
  authorname:string="";
  msg:string="";

  onSubmitClick(){
    console.log(this.bookname);
    console.log(this.bookprice);
    console.log(this.authorname);
    this.msg ="Form Submitted.....";
  }
}