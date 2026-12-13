import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-setting',
  templateUrl: './setting.page.html',
  styleUrls: ['./setting.page.scss'],
  standalone: false,
})
export class SettingPage implements OnInit {
  imageUrl:string = ""
  password:string = ""
  isSixChar:boolean = false
  isHasNumber:boolean = false
  isSpecialChar:boolean = false

  constructor() { }

  ngOnInit() {
  }

}
