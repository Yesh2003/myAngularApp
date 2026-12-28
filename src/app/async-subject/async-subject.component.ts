import { Component } from '@angular/core';
import { CommonlistService } from '../commonlist.service';

@Component({
  selector: 'app-async-subject',
  templateUrl: './async-subject.component.html',
  styleUrl: './async-subject.component.css'
})
export class AsyncSubjectComponent 
{
constructor(public cs:CommonlistService)
{
      this.cs.as.subscribe((data)=>
      {
        console.log(data);
      })
}

send()
{
  this.cs.as.complete();   //this complete method should be called with async subject refernce after the call it will send the data 
}

}
