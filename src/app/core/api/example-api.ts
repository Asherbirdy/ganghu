import { Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import { useRequest } from '@/app/core/helpers/use-request';

export interface ExampleItem {
  id: string;
  name: string;
}

@Injectable({
  providedIn: 'root',
})
export class ExampleApi {
  private readonly request = useRequest();

  getList(params?: { page?: number; keyword?: string }): Observable<ExampleItem[]> {
    return this.request.get<ExampleItem[]>('/examples', { params });
  }

  getDetail(id: string): Observable<ExampleItem> {
    return this.request.get<ExampleItem>(`/examples/${id}`);
  }

  create(payload: Omit<ExampleItem, 'id'>): Observable<ExampleItem> {
    return this.request.post<ExampleItem>('/examples', payload);
  }
}
