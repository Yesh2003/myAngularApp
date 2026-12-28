import { Params } from '@angular/router';;
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user1',
  templateUrl: './user1.component.html',
  styleUrl: './user1.component.css'
})
export class User1Component implements OnInit, AfterViewInit {
  id: number;
  constructor(public rou: ActivatedRoute) {
    this.rou.params.subscribe((params: Params) => {
      console.log(+params.id)
      this.id = +params.id;
    }
    )
  }
  ngAfterViewInit() {


  }
  ngOnInit(): void {

  }



}
