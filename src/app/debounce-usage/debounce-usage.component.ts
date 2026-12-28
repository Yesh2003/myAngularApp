import { Component } from '@angular/core';
import { from, of } from 'rxjs';
import { debounce, debounceTime, filter, map } from 'rxjs/operators';
import { pipe } from 'rxjs';


@Component({
  selector: 'app-debounce-usage',
  templateUrl: './debounce-usage.component.html',
  styleUrl: './debounce-usage.component.css'
})
export class DebounceUsageComponent {
  count: number = 0;

  debounceCall() {
    this.count = this.count + 1;

    console.log("Buttoon Clicked")
    this.checkStatus(this.count);
  }

  checkStatus(count: number) {

    of(count).pipe(filter((data: any) => data == 2),
      (map((data: number) => {
        debounceTime(10000);
      })),
    ).subscribe()
  }



}

