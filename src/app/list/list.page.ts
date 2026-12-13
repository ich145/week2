import { Component, OnInit } from '@angular/core';

interface Product {
  productName: string,
  productDate: Date,
  productPrice: number,
}

@Component({
  selector: 'app-list',
  templateUrl: './list.page.html',
  styleUrls: ['./list.page.scss'],
  standalone: false,
})
export class ListPage implements OnInit {
  today: string = '27 August 2026'
  currentDate = new Date()
  is5daysago = false
  numberClicked = 0

  // coupon
  couponCode: string = "0000"
  strValid: string = "Valid"
  discount: number = 0
  textColor: string = "red"

  books = [
    {
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      publishedDate: new Date('1960-07-11'),
      price: 7.99,
      discount: 10
    },
    {
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      publishedDate: new Date('1925-04-10'),
      price: 10.99,
      discount: 5
    },
    {
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      publishedDate: new Date('1813-01-28'),
      price: 12.75,
      discount: 15
    }
  ]


  checkValid() {
    //this.strValid = "Valid"
  }


  product: Product = {
    productName: 'Iphone 14',
    productDate: new Date(),
    productPrice: 14000000,
  }

  constructor() { }

  today_ind(): string {
    const arrayOfMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    const d = this.currentDate.getDate() // return integer between 1-31
    const m = this.currentDate.getMonth() // 0-11, i.e january is 0
    const y = this.currentDate.getFullYear() // four digit year
    return d + '-' + arrayOfMonths[m] + '-' + y
  }

  goYesterday() {
    this.currentDate.setDate(this.currentDate.getDate() - 1)
    this.numberClicked++
    if (this.numberClicked == 5) this.is5daysago = true
  }

  ngOnInit() {
  }

}
