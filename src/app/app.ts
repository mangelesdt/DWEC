import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product, ProductService } from './services/product';
import { CommonModule } from '@angular/common';
import { ProductsListComponent } from './components/products-list/products-list';
import { ProductFormComponent } from './components/product-form/product-form';
import { ProductFilterComponent } from './components/product-filter/product-filter';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ProductsListComponent, ProductFormComponent, ProductFilterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gestion-producto');

  productos: Product[] = [];

  constructor(private productService: ProductService){
  }

  onProductoCreado(producto: any) {
    this.productService.agregarProducto(producto);
  }
}
