import { Component, OnInit } from '@angular/core';
import { Food } from '../food';

interface Pasta {
  name: string;
  url: string;
  description: string;
  price: number;
}

@Component({
  selector: 'app-pasta',
  templateUrl: './pasta.page.html',
  styleUrls: ['./pasta.page.scss'],
  standalone: false,
})
export class PastaPage implements OnInit {
  jenistampilan: string = 'accordion';
  searchTerm: string = '';

  allPastas: any[] = [];
  pastas: any[] = [];
  constructor(private foodservice: Food) {}

  ngOnInit() {
    this.foodservice.pastaList().subscribe((data) => {
      this.allPastas = data;
      this.applyFilter();
    });
  }

  applyFilter() {
    const term = this.searchTerm.trim().toLowerCase();
    this.pastas = this.allPastas.filter((pasta) =>
      pasta.name.toLowerCase().includes(term),
    );
  }

  chunkArray(arr: any[], chunkSize: number): any[][] {
    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    return result;
  }
}
