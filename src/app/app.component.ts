import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  title = 'Employee_Leave_Application';

  @ViewChild('EmplyeeForm')
  EmplyeeForm!: NgForm;

  ToValue!: string;
  FromValue!: string;

  onEmpSubmit() {

    if (
      this.EmplyeeForm.invalid ||
      (this.ToValue && this.FromValue && this.ToValue < this.FromValue)
    ) {
      this.EmplyeeForm.control.markAllAsTouched();
      return;
    }

    console.log(this.EmplyeeForm.value);

    this.EmplyeeForm.resetForm();
  }
}