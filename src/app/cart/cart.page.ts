import { Dexieservice, MyItem } from '../dexieservice';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: false,
})
export class CartPage implements OnInit {
  items: MyItem[] = [];

  constructor(
    private dex: Dexieservice,
    private cdr: ChangeDetectorRef,
  ) {}

  async loadItems() {
    try {
      this.items = await this.dex.getAllItems();
      this.cdr.markForCheck();
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  }

  ngOnInit() {
    this.loadItems();
  }

  ionViewWillEnter() {
    this.loadItems();
    this.cdr.detectChanges();
  }

  get grandTotal(): number {
    return this.items.reduce((total, item) => total + item.price * item.num, 0);
  }

  increaseNum(id: number) {
    this.dex
      .increaseNum(id)
      .then(() => {
        this.loadItems();
      })
      .catch((error) => {
        alert('Error :' + error);
      });
  }

  decreaseNum(id: number) {
    this.dex
      .decreaseNum(id)
      .then(() => {
        this.loadItems();
      })
      .catch((error) => {
        alert('Error :' + error);
      });
  }
}
