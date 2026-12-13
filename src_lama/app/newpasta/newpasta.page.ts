import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Food } from '../food';

@Component({
  selector: 'app-newpasta',
  templateUrl: './newpasta.page.html',
  styleUrls: ['./newpasta.page.scss'],
  standalone: false,
})
export class NewpastaPage implements OnInit {
  new_name: string = '';
  new_desc: string = '';
  new_price: number = 30000;
  arr_price: number[] = [];
  new_url: string = '';
  new_spicy: boolean = false;
  alertButtons = ['OK'];
  constructor(private foodservice: Food, private router: Router) {}

  ngOnInit() {
    this.arr_price = this.generateNumberOptions(30000, 50000, 2000);
  }

  generateNumberOptions(start: number, end: number, step: number): number[] {
    const options: number[] = [];
    for (let i = start; i <= end; i += step) {
      options.push(i);
    }
    return options;
  }
  submitpasta(){
  this.foodservice.addPasta(this.new_name,this.new_url,this.new_desc,this.new_price,this.new_spicy)
  this.router.navigate(['/pasta']);
  }

  
}
