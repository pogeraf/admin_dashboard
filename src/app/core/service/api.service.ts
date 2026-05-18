import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { BaseApiResponse } from '@core/models/api.interface';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  public get<T>(path: string): Observable<T> {
    return this.http
      .get<BaseApiResponse<T>>(`${this.baseUrl}${path}`)
      .pipe(map((response) => response.data));
  }
}
