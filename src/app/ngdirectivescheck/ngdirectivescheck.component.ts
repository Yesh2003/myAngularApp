import { Component } from '@angular/core';


@Component({
  selector: 'app-ngdirectivescheck',
  templateUrl: './ngdirectivescheck.component.html',
  styleUrl: './ngdirectivescheck.component.css'
})
export class NgdirectivescheckComponent {
  serverstat:string;
  server:string="Yeshwanth";
  serverID=101;
  items:object;

  item= [
    {name:"yesh",age:21},
    {name:"Rahim",age:22},
    {name:"Ramu",age:23},
    {name:"RK",age:24},
  
  ];


  constructor()
  {
    this.serverstat=Math.random()> 0.5 ? 'online' :'offline';   //it will calls automatically whwn ever it reloads
  }

  getcolor()
  {
    //var x= this.serverstat==='online' ? 'green' :'red';   //single line lambda expression
      // return x;
      if(this.serverstat==='online') 
      {
        return String('green');
      }
      else{
        return String('red');
      }
     
  }
  status()
  {
     return this.serverstat
  }





}
