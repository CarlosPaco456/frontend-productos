import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/products`;

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  createProduct(product: Product, image?: File): Observable<Product> {
    const formData = new FormData();
    formData.append('name', product.name);
    formData.append('price', product.price.toString());
    formData.append('stock', product.stock.toString());
    
    if (product.description) {
      formData.append('description', product.description);
    }
    
    if (image) {
      formData.append('image', image);
    }

    return this.http.post<Product>(this.apiUrl, formData);
  }

  updateProduct(id: number, product: Product, image?: File): Observable<Product> {
    const formData = new FormData();
    
    if (product.name) formData.append('name', product.name);
    if (product.price !== undefined) formData.append('price', product.price.toString());
    if (product.stock !== undefined) formData.append('stock', product.stock.toString());
    if (product.description) formData.append('description', product.description);
    if (image) formData.append('image', image);

    return this.http.patch<Product>(`${this.apiUrl}/${id}`, formData);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getImageUrl(imageUrl: string): string {
    return `${environment.apiUrl}${imageUrl}`;
  }
}