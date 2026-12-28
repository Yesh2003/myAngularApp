import { Component, OnInit, OnDestroy } from '@angular/core';
import { interval, Observer, Subscription } from 'rxjs';  //implementing interval function from rxjs
import { Observable } from 'rxjs-compat';
import { count } from 'rxjs-compat/operator/count';

@Component({
  selector: 'app-home1',
  templateUrl: './home1.component.html',
  styleUrl: './home1.component.css'
})

export class Home1Component implements OnInit {

  objsubscribed: Subscription;
  observableobject;
  ngOnInit(): void {

  }





}