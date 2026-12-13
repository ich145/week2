import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Food } from '../food';
import { Dexieservice } from '../dexieservice';

@Component({
  selector: 'app-pasta',
  templateUrl: './pasta.page.html',
  styleUrls: ['./pasta.page.scss'],
  standalone: false,
})
export class PastaPage implements OnInit {
  constructor(
    private foodservice: Food,
    private cdr: ChangeDetectorRef,
    private dex: Dexieservice,
  ) {}

  pastas: any[] = [];

  jenistampilan = 'accordion';

  chunkArray(arr: any[], chunkSize: number): any[][] {
    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    return result;
  }

  ngOnInit() {
    this.foodservice.pastaList().subscribe((data) => {
      this.pastas = data;
      //this.cdr.markForCheck();
    });
  }

  ionViewWillEnter() {
    this.foodservice.pastaList().subscribe((data) => {
      this.pastas = data;
      this.cdr.markForCheck();
    });
  }
  addtocart(id: number, name: string, price: number, num: number) {
    this.dex
      .addItem(id, name, price, num)
      .then(() => {
        alert('Item added successfully.');
      })
      .catch((error) => {
        alert('Error adding item:' + error);
      });
  }
}
