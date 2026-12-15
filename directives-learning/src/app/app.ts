import { Component, signal } from '@angular/core';
import { employee } from './employee';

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
  
  employees: employee[] = [
    new employee(101, "John", 5000),
    new employee(102, "Smith", 5000),
    new employee(103, "Nick", 6000)
  ];

  newemployee:employee = new employee(0,"",0);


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

  onInsertClick(){
   this.employees.push(new employee(this.newemployee.empId,this.newemployee.empname,this.newemployee.salary));
    this.newemployee.empId = 0;
    this.newemployee.empname = "";
    this.newemployee.salary = 0;
}

onDeleteClick(n:number){
   if(confirm("Are you sure to delete this emp?")){
      this.employees.splice(n,1);
   }
 }
}