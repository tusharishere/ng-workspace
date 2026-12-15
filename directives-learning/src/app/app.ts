
import { Component } from '@angular/core';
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
  myclass: string = "";
  b: boolean = false;
  country: string | null = null;

  cities: string[] = [
    "New Delhi", "Mumbai", "Banglore", "Hyderabad"
  ];

  originalemployees: employee[] = [
    new employee(101, "John", 5000),
    new employee(102, "Smith", 5000),
    new employee(103, "Nick", 6000)
  ];

  employees: employee[] = [];

  newemployee: employee = new employee(0, "", 0);

  str: string = "";
  sortcolumn: string = "empId";
  order: number = 1;

  constructor() {
    this.employees = this.originalemployees;

    if (this.marks >= 35) {
      this.mycolor = "green";
      this.myclass = "class1";
      this.b = true;
    } else {
      this.mycolor = "red";
      this.myclass = "class2";
      this.b = false;
    }
  }

  onInsertClick() {
    this.originalemployees.push(
      new employee(
        this.newemployee.empId,
        this.newemployee.empname,
        this.newemployee.salary
      )
    );

    this.newemployee.empId = 0;
    this.newemployee.empname = "";
    this.newemployee.salary = 0;

    this.onSearchClick();
  }

  onDeleteClick(n: number) {
    if (confirm("Are you sure to delete this emp?")) {
      let index = this.originalemployees.indexOf(this.employees[n]);
      this.originalemployees.splice(index, 1);
      this.onSearchClick();
    }
  }

  onSearchClick() {
    this.employees = this.originalemployees.filter((emp) => {
      return emp.empname.toLowerCase()
        .indexOf(this.str.toLowerCase()) >= 0;
    });
  }

  onSortClick() {
    this.employees.sort((emp1, emp2) => {

      if (this.sortcolumn == "empId") {
        if (emp1.empId < emp2.empId)
          return -1 * this.order;
        else if (emp1.empId > emp2.empId)
          return 1 * this.order;
        else
          return 0;

      } else if (this.sortcolumn == "empname") {
        if (emp1.empname < emp2.empname)
          return -1 * this.order;
        else if (emp1.empname > emp2.empname)
          return 1 * this.order;
        else
          return 0;

      } else {
        if (emp1.salary < emp2.salary)
          return -1 * this.order;
        else if (emp1.salary > emp2.salary)
          return 1 * this.order;
        else
          return 0;
      }
    });
  }
}
