import { Component, OnInit } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CommonlistService } from '../commonlist.service';

@Component({
  selector: 'app-behavior-subject',
  templateUrl: './behavior-subject.component.html',
  styleUrl: './behavior-subject.component.css'
})
export class BehaviorSubjectComponent implements OnInit

{
constructor(public bt : CommonlistService){}

ngOnInit(): void 
{
  this.bt.sb.subscribe
  (

  (data:any)=>
  {
    console.log(data);
  }

  )

   
}
  

 
}
