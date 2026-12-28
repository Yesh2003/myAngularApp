import { Component, ViewChild } from '@angular/core';
import { from, fromEvent, interval, merge, of, range } from 'rxjs';
//import { map } from 'rxjs-compat/operator/map';
import {map,filter, take } from "rxjs/operators";

import{OnInit,AfterViewInit} from '@angular/core';



@Component({
  selector: 'app-operators',
  templateUrl: './operators.component.html',
  styleUrl: './operators.component.css'
})

export class OperatorsComponent 
{
  @ViewChild('btn') b :any
  @ViewChild('txt') t :any
  obs:any;
  numsarr:any;
  constructor()
  {
     from([1,2]).subscribe((data)=>          
  {                                                //here 'from' syntax will make to iteratable objects to iterate over
        console.log(data);
  })


  of([1,2,3]).subscribe((data)=>                    //single sequence of input will be taken if we give an array as input it will take
 //of([1,2,3]).subscribe((data)=>)                     //that as single ip
                                                
  {
    console.log(data);
  })

  // range(1,6).subscribe((data)=>
  // {
  //    console.log(data);
  // })

  // interval(1000).subscribe((data)=>
  // {
  //   console.log(data);
  // })
  }
  // iteration()
  // {
  //     console.log("Hello World");
  // }



 
//   ngOnInit() : void
//    {
//         //map operation
//       this.obs=of(2,3,4)
//        this.obs.pipe(map((data:any)=>{return data*5;}));        



//       // Filter Operation
//      var numsarr=from([1,2,3,4,5,6]);
//      var filterlist=numsarr.pipe(filter(num => num % 2 === 0));
//      filterlist.subscribe(value=>{
//       console.log(value);

//        //merge operation :It will merge the two observables and it can emit them one after another observable
//        var mergedobj=merge(this.obs,filterlist);
//        mergedobj.subscribe(val=>{console.log(val)});


//        //take operator
//        //pipe operator is used to perform an function in which a function emmiting values will be given to input as another function
//        var takeobj=range(1,10).pipe(take(4));   //here in parameters the given value will be taken to process 
//        takeobj.subscribe(val=>{console.log(val)})


//      })





       


//    }


//   ngAfterViewInit(): void                                                 //after html dom creation it will be intialized
//   {
//     fromEvent(this.b.nativeElement,'click').subscribe((data)=>{
//       console.log(data);
//     })

//     fromEvent(this.t.nativeElement,'click').subscribe((data1:any)=>   //if we give keyup inplace of change it will be dynamcially
//     {
//       console.log(data1.target.value);
//     })
    

//   }

// }


}