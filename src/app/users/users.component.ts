import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Params } from '@angular/router';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})

export class UsersComponent implements OnInit
{
  user:{id:string,name:string};
  constructor(public rs:ActivatedRoute)
  {

  }
  ngOnInit(): void {
    this.user={
      id:this.rs.snapshot.params['id'],
      name:this.rs.snapshot.params['name']
  };
  this.rs.params.subscribe((data:Params)=>{
    console.log(data);
  this.user={
    id:data['id'],
    name:data['name'],
  };

  });
  }
  

}
