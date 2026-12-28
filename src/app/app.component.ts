import { Component, ViewChild } from '@angular/core';
import { ChildComponent } from './child/child.component';
import { TestingservicesService } from './testingservices.service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { CommonlistService } from './commonlist.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],   //Here in this styleUrls we can use tags = styles:['h3{ background-color:red}']
  providers:[TestingservicesService,CommonlistService]
})

export class AppComponent 
{

  //name = 'myAngularAppsample';
  data1="Hello child component is activated";
  data2=[10,20,30,40,50];
  serverElements = [{type:'server', name:'Testserver',content:'Sample Content'}];
  constructor(public r:Router, public activeroute:ActivatedRoute)
  {
      
  }

  navigatefun()
  {
    this.r.navigate(['/aboutus'])
  }

  //  navigatefun()
  //  {
  //   this.r.navigate(['aboutus'], {relativeTo: this.activeroute})     this function is written to navigate to a path which is relative
  //                                                                     by adding relative it will take the route of prsnt activated one
  //  }
    
   
  

}



