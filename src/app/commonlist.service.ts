import { Injectable } from '@angular/core';
import { BehaviorSubject, ReplaySubject, Subject,AsyncSubject } from 'rxjs';

@Injectable
({
  providedIn: 'root'
})
export class CommonlistService 
{
  mylist=['kia','maruthi','hyuandai'];
  SubjList=new Subject()                     //Normal Subject
  sb=new BehaviorSubject(this.mylist);       //BehaviorSubject to send the data which sent last
  rs=new ReplaySubject(2);                    //Replay subject will send the data which specified no of times by user here 
                                               //we can see 2 which says the last 2 items sent
 
  as=new AsyncSubject();


  


  constructor() 
  {

    this.sendthelist();
    this.rs.next("replay sub 1");
    this.rs.next("Replay sub 2");
    this.rs.next("Replay sub 3 ")
    this.as.next("Async Subject 1");
    this.as.next("Async subj 2");

   }

  

   sendthelist()
   {
    this.SubjList.next(this.mylist);
   }

   Addlistsintocommon(input:any)
   {
    
    this.mylist.push(input)
    this.sendthelist();
   }


}
