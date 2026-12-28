import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
  @Input() d1 ;

  @Input() d2;
  c1="Hello Templete Refernce Variable";

}
