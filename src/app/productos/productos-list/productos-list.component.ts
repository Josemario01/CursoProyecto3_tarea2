import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ProductService } from '../../core/services/product.service';
import { AuthService } from '../../core/services/auth.service';
import { Product } from '../../core/models/product';

@Component({
  selector: 'app-productos-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MatTableModule, MatButtonModule, MatIconModule],
  templateUrl: './productos-list.component.html',
  styleUrl: './productos-list.component.css'
})
export class ProductosListComponent implements OnInit {
  products: Product[] = [];
  displayedColumns: string[] = ['id', 'name', 'description', 'price', 'stock', 'category'];
  isAdmin = false;

  constructor(private productService: ProductService, private authService: AuthService) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.getRole() === 'SUPER-ADMIN-ROLE';
    if (this.isAdmin) {
      this.displayedColumns.push('actions');
    }
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAll().subscribe({
      next: (data) => this.products = data
    });
  }

  deleteProduct(id: number): void {
    if (!confirm('¿Seguro que querés eliminar este producto?')) {
      return;
    }
    this.productService.delete(id).subscribe({
      next: () => this.loadProducts()
    });
  }
}