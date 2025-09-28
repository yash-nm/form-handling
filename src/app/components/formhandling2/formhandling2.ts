import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';

export function commonPasswordValidator(control:AbstractControl):ValidationErrors|null
{
  let  commonPasswords = ["abcd" , "1234" , "password" ]

  if(control.value && commonPasswords.includes(control.value))
  {
    return { 'commonPassword' : true }
  }
  else
  {
    return null;
  }



}


@Component({
  selector: 'app-formhandling2',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './formhandling2.html',
  styleUrl: './formhandling2.css'
})
export class Formhandling2 {

  // FormGroup represents ReactiveFormgroup
  userForm!: FormGroup ;// will add initial value later

constructor(private formbuilder : FormBuilder)
{
 this.userForm = this.formbuilder.group({
    // represenmts form fields
    name:['yash',[Validators.required, Validators.minLength(4)]], // input fields with validators
    email : ['y@gmial.com' , [Validators.email] ],
    password : ['' , [Validators.required,commonPasswordValidator]]
  })  

}



onSubmit()
{
  console.log(this.userForm);
}

}
