import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { GetExampleResponseApiModel } from './models';

/**
 * Пример API-сервиса для практикантов.
 *
 * В таком сервисе пишутся HTTP-запросы к backend.
 */
@Injectable()
export class ExampleApiService {
  public constructor(private readonly http: HttpClient) {}

  public get(value: string): Observable<GetExampleResponseApiModel> {
    return this.http.get<GetExampleResponseApiModel>('/api/example', {
      params: { value },
    });
  }
}
