import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../../core/services/api';
import { environment } from '../../../environments/environment';

export interface Lote {
  id: number;
  batchCode: string;
  quantity: number;
  expiration: boolean;
  quantityIsZero: boolean;
  createdAt: string;
  expirationAt: string;
  productName: string;
  productId: number;
}

export interface LoteRequest {
  batchCode: string;
  quantity: number;
  productId: number;
  expirationAt: string;
}

@Injectable({ providedIn: 'root' })
export class EstoqueService {
  private readonly http = inject(HttpClient);
  API = `${environment.SERVIDOR}${API_BASE_URL}/batch`;

  listar(): Observable<Lote[]> {
    return this.http.get<Lote[]>(this.API);
  }

  criar(lote: LoteRequest): Observable<Lote> {
    return this.http.post<Lote>(this.API, lote);
  }

  atualizar(id: number, lote: LoteRequest): Observable<Lote> {
    return this.http.put<Lote>(`${this.API}/${id}`, lote);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
