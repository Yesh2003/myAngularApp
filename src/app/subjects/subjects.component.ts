import { Component } from '@angular/core';
import { Subject } from 'rxjs';
import { CommonlistService } from '../commonlist.service';


@Component({
  selector: 'app-subjects',
  templateUrl: './subjects.component.html',
  styleUrl: './subjects.component.css'
})
export class SubjectsComponent 
{
  val;
  constructor(public cl:CommonlistService)
  {

  }
   Addlists(input)
   {
    this.cl.Addlistsintocommon(input);
    
   }


}
