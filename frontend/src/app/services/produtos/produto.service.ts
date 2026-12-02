import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../../core/services/api';
import { environment } from '../../../environments/environment';

export interface Produto {
  id?: number;
  name: string;
  description: string;
  barcode: string;
  category: string;
  minimumStock: number;
  active: boolean;
  salePrice: number;
  costPrice: number;
  unitType?: string;
  productType?: string;
}

@Injectable({ providedIn: 'root' })
export class ProdutoService {
  private readonly http = inject(HttpClient);
  API = `${environment.SERVIDOR}${API_BASE_URL}/product`;;

  getAllProducts(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.API);
  }

  createProduct(produto: Produto): Observable<Produto> {
    return this.http.post<Produto>(this.API, produto);
  }

  updateProduct(id: number, produto: Produto): Observable<Produto> {
    return this.http.put<Produto>(`${this.API}/${id}`, produto);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API}/${id}`);
  }
}
