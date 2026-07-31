import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { CategoryService } from '../../core/services/category.service';
import { AuthService } from '../../core/services/auth.service';
import { Category } from '../../core/models/category';

@Component({
  selector: 'app-categorias-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MatTableModule, MatButtonModule],
  templateUrl: './categorias-list.component.html',
  styleUrl: './categorias-list.component.css'
})
export class CategoriasListComponent implements OnInit {
  categories: Category[] = [];
  displayedColumns: string[] = ['id', 'name', 'description'];
  isAdmin = false;

  constructor(private categoryService: CategoryService, private authService: AuthService) {}

  ngOnInit(): void {
    this.isAdmin = this.authService.getRole() === 'SUPER-ADMIN-ROLE';
    if (this.isAdmin) {
      this.displayedColumns.push('actions');
    }
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => this.categories = data
    });
  }

  deleteCategory(id: number): void {
    if (!confirm('¿Seguro que querés eliminar esta categoría?')) {
      return;
    }
    this.categoryService.delete(id).subscribe({
      next: () => this.loadCategories()
    });
  }
}