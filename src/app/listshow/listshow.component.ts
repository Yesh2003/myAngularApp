import { Component, OnInit } from '@angular/core';
import { CommonlistService } from '../commonlist.service';

@Component({
  selector: 'app-listshow',
  templateUrl: './listshow.component.html',
  styleUrl: './listshow.component.css'
})
export class ListshowComponent implements OnInit
{
  constructor(public cl: CommonlistService)
  {
    
  }
  show:any=[];
  ngOnInit(): void
  {
   this.cl.SubjList.subscribe(data=>
    {
      console.log(data);
      this.show=data;
    }
    )
    this.cl.sendthelist();
  }




}
