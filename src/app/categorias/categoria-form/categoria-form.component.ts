import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CategoryService } from '../../core/services/category.service';
import { Category } from '../../core/models/category';

@Component({
  selector: 'app-categoria-form',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './categoria-form.component.html',
  styleUrl: './categoria-form.component.css'
})
export class CategoriaFormComponent implements OnInit {
  isEditMode = false;
  categoryId: number | null = null;

  category: Category = {
    name: '',
    description: ''
  };

  constructor(
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.categoryId = Number(idParam);
      this.categoryService.getById(this.categoryId).subscribe({
        next: (data) => this.category = data
      });
    }
  }

  onSubmit(): void {
    if (this.isEditMode && this.categoryId) {
      this.categoryService.update(this.categoryId, this.category).subscribe({
        next: () => this.router.navigate(['/categorias'])
      });
    } else {
      this.categoryService.create(this.category).subscribe({
        next: () => this.router.navigate(['/categorias'])
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/categorias']);
  }
}