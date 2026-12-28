import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ApiserviceService } from '../apiservice.service';
import { Observable, Subscription, fromEvent } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';


@Component({
  selector: 'app-getdata',
  templateUrl: './getdata.component.html',
  styleUrl: './getdata.component.css'
})
export class GetdataComponent implements OnDestroy, AfterViewInit {
  private dataSubscription: Subscription;
  @ViewChild('emailInput') emailInput: ElementRef

  constructor(public serviceapi: ApiserviceService) {
    // Subscribe to the data observable in the constructor
    this.dataSubscription = this.serviceapi.getData().subscribe(
      data => {
        console.log("Iam getting data into component");
        console.log(data);
      },
      error => {
        console.error("Error fetching data", error);
      }
    );
  }

  ngAfterViewInit(): void {
    fromEvent(this.emailInput.nativeElement, 'keyup')
      .pipe(
        map(() => this.emailInput.nativeElement.value),
        tap((value: any) => {
          console.log(value)
          //this.servicefile.emicheck call
        }
        )
      ).subscribe();

  }

  ngOnDestroy() {
    // Unsubscribe from the data subscription when the component is destroyed
    this.dataSubscription.unsubscribe();
  }

  getdatafromserver() {
    // No need to subscribe again, as the service already handles subscription
    // Just calling the getData method will trigger the HTTP request
    this.serviceapi.getData().subscribe();
  }
}