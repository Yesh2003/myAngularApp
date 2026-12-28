import { Component, OnInit } from '@angular/core';
import { TestingservicesService } from '../testingservices.service';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError, RoutesRecognized, RouteConfigLoadStart, RouteConfigLoadEnd, ChildActivationStart, ChildActivationEnd } from '@angular/router';



@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  constructor(public t: TestingservicesService, private router: Router) {
    router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        console.log("Navigation Ends")
      }

    })
  }
  ngOnInit(): void {

  }
}
