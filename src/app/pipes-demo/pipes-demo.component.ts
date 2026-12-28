import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes-demo',
  templateUrl: './pipes-demo.component.html',
  styleUrl: './pipes-demo.component.css'
})
export class PipesDemoComponent {
  inptext='';
  person=[{
   ID:101, name:"Yesh",age:21,
  }];
  date=new Date();
  inpname:string='';
  inpgen:string='';


}
