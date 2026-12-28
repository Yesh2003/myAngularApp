import { Component } from '@angular/core';

@Component({
  selector: 'app-armstrongnumber',
  templateUrl: './armstrongnumber.component.html',
  styleUrl: './armstrongnumber.component.css'
})
export class ArmstrongnumberComponent 
{
  num:number;
  temp:number;
  sum:number=0;
  ans:string;
 
  check(event:any)
  {
      this.num=parseInt((<HTMLInputElement>event.target).value);
      this.temp=this.num;
      this.sum=0;
      while(this.temp>0)
      {
        let rem=this.temp%10;
        this.sum=this.sum+(rem*rem*rem);
        this.temp=Math.floor(this.temp/10);

     }

     if(this.sum==this.num)

     {
        this.ans="Armstrong Number";
     }
     else
     {
      this.ans="Not an armstrong";
     }

  }

}
