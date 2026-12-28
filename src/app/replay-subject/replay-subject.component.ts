import { Component,OnInit } from '@angular/core';
import { CommonlistService } from '../commonlist.service';

@Component({
  selector: 'app-replay-subject',
  templateUrl: './replay-subject.component.html',
  styleUrl: './replay-subject.component.css'
})
export class ReplaySubjectComponent 
{
   constructor(public cs : CommonlistService){}
   ngOnInit(): void 
   {
    this.cs.rs.subscribe((data:any
      )=>
      {
        console.log(data);
      })

   }



}
