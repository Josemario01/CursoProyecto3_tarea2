import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { Product } from '../../core/models/product';
import { Category } from '../../core/models/category';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './producto-form.component.html',
  styleUrl: './producto-form.component.css'
})
export class ProductoFormComponent implements OnInit {
  isEditMode = false;
  productId: number | null = null;
  categories: Category[] = [];

  product: Product = {
    name: '',
    description: '',
    price: 0,
    stock: 0,
    category: undefined as any
  };

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => this.categories = data
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.productId = Number(idParam);
      this.productService.getById(this.productId).subscribe({
        next: (data) => this.product = data
      });
    }
  }

  onSubmit(): void {
    if (this.isEditMode && this.productId) {
      this.productService.update(this.productId, this.product).subscribe({
        next: () => this.router.navigate(['/productos'])
      });
    } else {
      this.productService.create(this.product).subscribe({
        next: () => this.router.navigate(['/productos'])
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/productos']);
  }
}