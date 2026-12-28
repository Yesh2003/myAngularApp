import { Component, OnInit } from '@angular/core';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.css'
})
export class DropdownComponent implements OnInit {
  dropdownList = ["apple", "cat", "bag"];
  selectedItems = [];
  dropdownSettings = {};
  ngOnInit() {

    // this.dropdownList = [
    //   { item_id: 1, item: 'Mumbai' },
    //   { item_id: 2, item: 'Bangaluru' },
    //   { item_id: 3, item: 'Pune' },
    //   { item_id: 4, item: 'Navsari' },
    //   { item_id: 5, item: 'New Delhi' }
    // ];

    // this.dropdownSettings = {
    //   singleSelection: false,
    //   idField: 'item_id',
    //   textField: 'item',
    //   selectAllText: 'Select All',
    //   unSelectAllText: 'UnSelect All',
    //   itemsShowLimit: 3,
    //   allowSearchFilter: true
    // };
  }


  showSelected(selectedItem) {
    console.log(selectedItem)
  }
  names = ['Emil', 'Tobias', 'Linus'];
  selectedName = this.names[0];


}
