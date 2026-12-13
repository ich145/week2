import { Component, OnInit } from '@angular/core';

interface Product {
  productName: string;
  productDate: Date;
  productPrice: number;
  quantity: number; // Add quantity property to the Product interface
}

@Component({
  selector: 'app-list',
  templateUrl: './list.page.html',
  styleUrls: ['./list.page.scss'],
  standalone: false, //nggak pae ngmodule
})
export class ListPage implements OnInit {
  today: string = '26 Agustus 2026';
  currentDate = new Date();
  is5daysago = false;
  is5dayslater = false;
  numberclicked = 0;

  //week4
  couponCode: string = '0000';
  strValid: string = 'invalid';
  discount: number = 0;
  textColor:string="red";

  product: Product = {
    productName: 'Iphone 14',
    productDate: new Date(),
    productPrice: 14000000,
    quantity: 1, // Add quantity property to the product object
  };
  books = [
    {
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      publishedDate: new Date('1960-07-11'),
      price: 7.99,
      discount: 10,
    },
    {
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      publishedDate: new Date('1925-04-10'),
      price: 10.99,
      discount: 5,
    },
    {
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      publishedDate: new Date('1813-01-28'),
      price: 12.75,
      discount: 15,
    },
  ];

  constructor() {}

  ngOnInit() {}

  checkValid() {
    if (this.couponCode === '1234') {
      this.strValid = 'valid';
      this.discount = 5;
      this.textColor="green";
    } else if (this.couponCode === '6789') {
      this.strValid = 'valid';
      this.discount = 10;
      this.textColor="green";
    } else {
      this.strValid = 'invalid';
      this.discount = 0;
      this.textColor="red";
    }
  }

  today_ind() {
    //ex1
    const namaHari = [
      'Minggu',
      'Senin',
      'Selasa',
      'Rabu',
      'Kamis',
      'Jumat',
      'Sabtu',
    ];
    const namaBulan = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ];
    const arrayOfMonths = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ];

    const namaHariIni = namaHari[this.currentDate.getDay()];
    const namaBulanIni = namaBulan[this.currentDate.getMonth()];

    const d = this.currentDate.getDate();
    const m = this.currentDate.getMonth();
    const y = this.currentDate.getFullYear();
    //return d + ' ' + arrayOfMonths[m] + ' ' + y;

    return namaHariIni + ', ' + d + '-' + namaBulanIni + '-' + y;
  }

  goYesterday() {
    this.currentDate.setDate(this.currentDate.getDate() - 1);
    this.numberclicked++;
    if (this.numberclicked >= 5) {
      this.is5daysago = true;
    }
  }
  goTomorrow() {
    this.currentDate.setDate(this.currentDate.getDate() + 1);
    this.numberclicked++;
    if (this.numberclicked >= 5) {
      this.is5dayslater = true;
    }
  }
  resetDate() {
    this.currentDate = new Date();
    this.is5daysago = false;
    this.is5dayslater = false;
    this.numberclicked = 0;
  }

  getDiscountedPrice(book: { price: number; discount: number }): number {
    return book.price - (book.price * book.discount) / 100;
  }
  // Hitung harga akhir setelah diskon kupon tambahan (Exercise 2)
  getFinalPrice(book: { price: number; discount: number }): number {
    const priceAfterBookDiscount = this.getDiscountedPrice(book);
    return priceAfterBookDiscount * (1 - this.discount / 100);
  }

  get totalAmount(): number {
    return this.product.productPrice * this.product.quantity;
  }

  decreaseQuantity() {
    if (this.product.quantity > 0) {
      this.product.quantity--;
    }
  }

  increaseQuantity() {
    if (this.product.quantity < 10) {
      this.product.quantity++;
    }
  }
}
