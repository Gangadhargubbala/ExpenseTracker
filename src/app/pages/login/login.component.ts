import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthserviceService } from '../../service/authservice/authservice.service';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(private authservice: AuthserviceService, private route: Router) { }
  isLogin = true;
  loginEmail = '';
  loginPassword = '';
  fullName = '';
  signupEmail = '';
  phoneNumber = '';
  signupPassword = '';
  confirmPassword = '';


  login() {
    this.authservice
      .login(this.loginEmail, this.loginPassword)
      .then((result) => {
        this.clearFields();
        this.route.navigate(['/dashboard']);
        // Navigate to dashboard

      })
      .catch((error) => {

        alert('Invalid Email or Password');

      });

  }
  signup() {
    this.authservice.register(this.fullName, this.signupEmail, this.signupPassword, this.phoneNumber)
      .then((result) => {
        this.clearFields();
        alert('Registration Sucessfull');
      })
      .catch((error) => {
        alert(error.message);
      });
  }

  clearFields() {
    this.loginEmail = '';
    this.loginPassword = '';
    this.fullName = '';
    this.signupEmail = '';
    this.phoneNumber = '';
    this.signupPassword = '';
    this.confirmPassword = '';
  }
}