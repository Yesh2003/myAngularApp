import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-observableobjects',
  templateUrl: './observableobjects.component.html',
  styleUrl: './observableobjects.component.css'
})
export class ObservableobjectsComponent 
{
      myobs=new Observable(
        (listen)=>
        {
             listen.next(7);
             listen.next(2);
             setTimeout(()=>listen.next(3),1000);
             setTimeout(()=>listen.next(4),1000);
             setTimeout(()=>listen.next(6),1000);
             setTimeout(()=>listen.error("Data leak error"),1000);
             setTimeout(()=>listen.complete(),1000);
             
        }
   
      )
      test()
      {
        this.myobs.subscribe(
          data=>{console.log(data)},
          err=>{console.log(err)},
          ()=>{console.log("Function subscribed is completed")},
        )
      }
}
