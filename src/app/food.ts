import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Food {
  private readonly http = inject(HttpClient);

  pastas = [
    {
      name: 'SHRIMP SCAMPI',
      url: 'http://unos.com/wp-content/uploads/2025/07/Pasta_ShrimpScampi_8-20_300.jpg',
      description:
        'Shrimp sautéed with garlic, diced tomatoes and basil in a white wine sauce on vermicelli with parmesan',
      price: 42000,
      spicy: true,
    },
    {
      name: 'CHICKEN SPINOCCOLI',
      url: 'http://unos.com/wp-content/uploads/2025/07/Pasta_ChickenSpinoccoli_8-20_300.jpg',
      description:
        'Our housemade chicken roulade filled with mozzarella, feta, broccoli, spinach, tomatoes, garlic and basil, on top of penne tossed with sautéed pesto, alfredo and our chunky vine-ripened tomato sauce.',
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
      spicy: true,
    },
    {
      name: 'RATTLESNAKE PASTA',
      url: 'http://unos.com/wp-content/uploads/2025/07/Pasta_Rattlesnake_8-20_300.jpg',
      description:
        'Sautéed chicken and spicy alfredo tossed with penne pasta and topped with cheddar and slices of jalapeño. It may just bite back.',
      price: 36000,
      spicy: true,
    },
  ];

  pastaList(): Observable<any> {
    return this.http.get('https://ubaya.fun/hybrid/160424086/pastas.php');
  }

  pastaDetail(id: number): Observable<any> {
    return this.http.get(
      'https://ubaya.fun/hybrid/160424086/pasta_detail.php?id=' + id,
    );
  }

  addPasta(
    p_name: string,
    p_url: string,
    p_description: string,
    p_price: number,
  ) {
    //this.pastas.push({name: p_name, url: p_url, description: p_description, price: p_price, spicy: true})
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });
    const body = new URLSearchParams();
    body.set('name', p_name);
    body.set('description', p_description);
    body.set('url', p_url);
    body.set('price', p_price.toString());
    const urlEncodedData = body.toString();
    return this.http.post(
      'https://ubaya.fun/hybrid/160424086/new_pasta.php',
      urlEncodedData,
      { headers },
    );
  }

  updatePasta(
    p_id: number,
    p_name: string,
    p_url: string,
    p_description: string,
    p_price: number,
  ) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });
    const body = new URLSearchParams();
    body.set('id', p_id.toString());
    body.set('name', p_name);
    body.set('description', p_description);
    body.set('url', p_url);
    body.set('price', p_price.toString());
    const urlEncodedData = body.toString();

    return this.http.post(
      'https://ubaya.fun/hybrid/160424086/update_pasta.php',
      urlEncodedData,
      { headers },
    );
  }

  deletePasta(p_id: number) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });
    const body = new URLSearchParams();
    body.set('id', p_id.toString());
    const urlEncodedData = body.toString();

    return this.http.post(
      'https://ubaya.fun/hybrid/160424086/delete_pasta.php',
      urlEncodedData,
      { headers },
    );
  }

  addInstruction(pasta_id: number, step: number, instruction: string) {
    const headers = new HttpHeaders({
      'Content Type': 'application/x-www-form-urlencoded',
    });
    const body = new URLSearchParams();
    body.set('pasta_id', pasta_id.toString());
    body.set('step', step.toString());
    body.set('instruction', instruction);

    return this.http.post(
      'https://ubaya.fun/hybrid/160424086/new_instruction.php',
      body.toString(),
      { headers },
    );
  }
  login(username: string, password: string) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });
    const body = new URLSearchParams();
    body.set('username', username);
    body.set('password', password);
    const urlEncodedData = body.toString();

    return this.http.post(
      'https://ubaya.fun/hybrid/160424086/login.php',
      urlEncodedData,
      { headers },
    );
  }
  uploadImage(p_name: string, p_base64: string) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });
    const body = new URLSearchParams();
    body.set('name', p_name.toString());
    body.set('base64', p_base64.toString());
    const urlEncodedData = body.toString();
    return this.http.post(
      'https://ubaya.fun/hybrid/160424086/upload_image.php',
      urlEncodedData,
      { headers },
    );
  }
}