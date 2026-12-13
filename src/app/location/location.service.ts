import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface SharedLocation {
  latitude: number;
  longitude: number;
  updatedAt: string;
}

interface LocationResponse {
  success: boolean;
  location: SharedLocation;
}

@Injectable({
  providedIn: 'root',
})
export class LocationService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.locationApiUrl;

  updateLocation(
    token: string,
    latitude: number,
    longitude: number,
  ): Observable<unknown> {
    return this.http.post<unknown>(
      this.apiUrl,
      { latitude, longitude },
      { headers: this.authorizationHeaders(token) },
    );
  }

  getLocation(token: string): Observable<SharedLocation> {
    return this.http
      .get<LocationResponse>(this.apiUrl, {
        headers: this.authorizationHeaders(token),
      })
      .pipe(map((response) => response.location));
  }

  stopSharing(token: string): Observable<unknown> {
    return this.http.delete<unknown>(this.apiUrl, {
      headers: this.authorizationHeaders(token),
    });
  }

  private authorizationHeaders(token: string): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }
}
