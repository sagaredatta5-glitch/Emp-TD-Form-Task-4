import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Emp-TD-Form-Task-4';
   @ViewChild('leaveForm') leaveForm!:NgForm

  today!: string
  fromDate!:string
toDate: any;
 
onsubmit(){
  console.log(this.leaveForm.value);
  
this.leaveForm.reset()
}
}
