import { Component } from '@angular/core';

@Component({
  selector: 'app-interpolationops',
  templateUrl: './interpolationops.component.html',
  styleUrl: './interpolationops.component.css'
})
export class InterpolationopsComponent 
{
    userid:number=10;  //we can specify the type of data or else typescript will automatically detect the type
    username:string='yeshwanth';
    userstatus:string='Offline';
    allow:boolean;
    studentadd="the student was not triggred to add";
   constructor()   //this constructor will automatically calls when the webpage loads
   {
   setTimeout(() => 
   {
    this.allow=true;
   }, 3000);
   }
  addstudent()
   {
    this.studentadd="Student Was Triggred";
   }


}


