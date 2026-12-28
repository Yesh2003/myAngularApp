import { AfterViewInit, Component, OnInit } from '@angular/core';
// import { FormGroup, FormControl, FormArray, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { filter, map } from 'rxjs/operators';
import { ajax } from 'rxjs/ajax';


@Component({
  selector: 'app-form-component',
  templateUrl: './form-component.component.html',
  styleUrl: './form-component.component.css'
})
export class FormComponentComponent implements OnInit {

  genders = ['male', 'female'];

  signUpForm: FormGroup;
  constructor() { }

  ngOnInit(): void {

    this.signUpForm = new FormGroup({
      'username': new FormControl(null, Validators.required, this.isAlreadyExistUsername.bind(this)),
      'email': new FormControl(null, [Validators.required, Validators.email], this.isRestrictedEmails.bind(this)),
      'password': new FormControl(null, Validators.required, this.isPasswordStrong.bind(this))
    });
  }//new FormControl(null:intialValue,  Validators.required: Required Validations of Field ,  this.function(): AsyncFunction Returns value)

  onSubmit() {
    console.log(this.signUpForm.value);
    this.signUpForm.reset();
  }

  // isRestrictedNames(control: FormControl): { [s: string]: boolean } {
  //   if (this.restrictedNames.includes(control.value)) {
  //     return { nameIsRestricted: true };
  //   }
  //   return null;
  // }

  isRestrictedEmails(control: FormControl): Promise<any> | Observable<any> {
    var isEmailUnique;
    // this.servicefile.registerDetailsEmail(control.value).subscribe((response) => {
    //   isEmailUnique = response;
    // })
    let promise = new Promise((resolve, reject) => {
      setTimeout(() => {
        if (isEmailUnique == false) {
          resolve({ emailIsRestricted: true });
        } else {
          resolve(null);
        }
      }, 2000)
    });
    return promise;
  }


  isAlreadyExistUsername(control: FormControl): Promise<any> | Observable<any> {
    var isUsernameUnique;
    // this.servicefile.registerDetailsUsername(control.value).subscribe((response) => {
    //   isUsernameUnique = response;
    // })

    let promise = new Promise((resolve, reject) => {
      setTimeout(() => {
        if (isUsernameUnique == false) {
          resolve({ usernameRestricted: true });
        } else {
          resolve(null);
        }
      }, 2000)
    });
    return promise;
  }

  isPasswordStrong(control: FormControl): Promise<any> | Observable<any> {
    var isStrong;


    // this.servicefile.registerDetailsPassword(control.value).subscribe((response) => {
    //   isStrong = response
    // })

    let promise = new Promise((resolve, reject) => {
      setTimeout(() => {
        if (isStrong == false) {
          resolve({ passwordNotStrong: true });
        } else {
          resolve(null);
        }
      }, 2000)
    });
    return promise;
  }









}
