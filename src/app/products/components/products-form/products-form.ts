import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Product {
  id?: number;
  nombre: string;
  descripcion: string;
  precio: number;
  cantidad: number;
  imagenUrl?: string;
}

@Component({
  selector: 'app-products-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products-form.html',
  styleUrl: './products-form.css',
})
export class ProductsForm {

  @Input() product: Product = {
    nombre: '',
    descripcion: '',
    precio: 0,
    cantidad: 0,
    imagenUrl: ''
  };

  @Input() mode: 'create' | 'edit' = 'create';
  @Input() visible = false;

  @Output() save = new EventEmitter<Product>();
  @Output() close = new EventEmitter<void>();

  onSubmit() {
    this.save.emit(this.product);
  }

  onClose() {
    this.close.emit();
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.product.imagenUrl = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }
}
