import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Food } from '../food';

interface Pasta {
  name: string;
  url: string;
  description: string;
  price: number;
}

@Component({
  selector: 'app-pastadetail',
  templateUrl: './pastadetail.page.html',
  styleUrls: ['./pastadetail.page.scss'],
  standalone: false,
})
export class PastadetailPage implements OnInit {
  index = 0;
  pastas: any = {};

  constructor(
    private route: ActivatedRoute,
    private foodservice: Food,
  ) {}

  ngOnInit() {
    //this.pastas = this.foodservice.pastas;

    this.route.params.subscribe((params) => {
      //this.index = Number(params['index']);
      this.foodservice.pastaDetail(params['index']).subscribe((data) => {
        this.pastas = data;
      });
    });
  }
}
