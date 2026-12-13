import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-setting',
  templateUrl: './setting.page.html',
  styleUrls: ['./setting.page.scss'],
  standalone: false,
})
export class SettingPage implements OnInit {
  profilePhotoUrl: string = '';
  password: string = '';

  hasMinLength = false;
  hasNumber = false;
  hasSpecialChar = false;

  constructor() {}

  ngOnInit() {
    this.checkPasswordStrength();
  }

  checkPasswordStrength() {
    this.hasMinLength = this.password.length > 6;
    this.hasNumber = /\d/.test(this.password);
    this.hasSpecialChar = /[!@#$%^&*()]/.test(this.password);
  }
}