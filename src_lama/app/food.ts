import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Food {
  constructor(private http: HttpClient) {}
  pastas = [
    {
      name: 'SHRIMP SCAMPI',
      url: 'http://unos.com/wp-content/uploads/2025/07/Pasta_ShrimpScampi_8-20_300.jpg',
      description:
        'Shrimp sauteed with garlic, diced tomatoes and basil in a white wine sauce on vermicelli with parmesan.',
      price: 42000,
      spicy: false,
    },
    {
      name: 'CHICKEN SPINOCOLI',
      url: 'http://unos.com/wp-content/uploads/2025/07/Pasta_ChickenSpinoccoli_8-20_300.jpg',
      description:
        'Our handmade chicken roulade filled with mozzarella, broccoli, spinach, tomatoes, garlic and basil, on top of penne tossed with sauteed pesto, alfredo and chunky vine-ripened tomato sauce.',
      price: 35000,
      spicy: false,
    },
    {
      name: 'CHICKEN & BROCCOLI ALFREDO',
      url: 'http://unos.com/wp-content/uploads/2025/07/CHICKEN_BROCCOLI_ALFREDO-min-1024x683.png',
      description:
        'Cavatappi, chicken and broccoli tossed in alfredo sauce topped with parmesan cheese.',
      price: 38000,
      spicy: false,
    },
    {
      name: 'DEEP DISH MAC & CHEESE',
      url: 'http://unos.com/wp-content/uploads/2025/07/Pasta_MacCheese_8-20_300.jpg',
      description:
        'Ooey, gooey, cheesy goodness penne with aged cheddar and parmesan baked in a deep dish pan.',
      price: 42000,
      spicy: false,
    },
    {
      name: 'RATTLESNAKE PASTA',
      url: 'http://unos.com/wp-content/uploads/2025/07/Pasta_Rattlesnake_8-20_300.jpg',
      description:
        'Sauteed chicken and spicy alfredo tossed with penne pasta and topped with cheddar and slices of jalapeno.',
      price: 36000,
      spicy: true,
    },
  ];

  pastaList(): Observable<any> {
    return this.http.get('https://ubaya.fun/hybrid/160424086/pastas.php');
  }

  pastaDetail(id: number): Observable<any> {
    return this.http.get(
      'https://ubaya.fun/hybrid/160424086/pasta_detail.php?id=' + id);
  }

  addPasta(
    p_name: string,
    p_url: string,
    p_description: string,
    p_price: number,
    p_spicy: boolean,
  ) {
    this.pastas.push({
      name: p_name,
      url: p_url,
      description: p_description,
      price: p_price,
      spicy: p_spicy,
    });
  }
}
