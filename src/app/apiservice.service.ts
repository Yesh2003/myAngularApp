import { Injectable } from '@angular/core';
import { Observable, Subject, Subscription } from 'rxjs';
import { ajax } from 'rxjs/internal-compatibility';
import { map, multicast, share, shareReplay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiserviceService {
  private dataObservable: Observable<any>;

  constructor() { }

  getData(): Observable<any> {
    if (!this.dataObservable) {
      this.dataObservable = ajax({
        url: "https://jsonplaceholder.typicode.com/todos/1",
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': true,
        }
      }).pipe(
        map((response: any) => {
          console.log("Getting Data");
          console.log(response.response);
          return response.response;
        }),
        share()
      );
    }
    return this.dataObservable;
  }


}
