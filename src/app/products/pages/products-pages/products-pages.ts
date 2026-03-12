import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsToolbar } from '../../components/products-toolbar/products-toolbar';
import { ProductsForm } from '../../components/products-form/products-form';
import { ProductsTable, Product } from '../../components/products-table/products-table';
import { NotificationsDropdownComponent } from '../../../dashboard/components/notifications-dropdown/notifications-dropdown.component';
import { UserDropdownComponent } from '../../../dashboard/components/user-dropdown/user-dropdown.component';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [
    CommonModule,
    ProductsToolbar,
    ProductsTable,
    ProductsForm,
    NotificationsDropdownComponent,
    UserDropdownComponent,
  ],
  templateUrl: './products-pages.html',
  styleUrl: './products-pages.css',
})
export class ProductsPages {
  products: Product[] = [
    {
      id: 1,
      nombre: 'Laptop',
      descripcion: '',
      precio: 15000,
      cantidad: 10,
      imagenUrl: '',
    },
    {
      id: 2,
      nombre: 'Mouse',
      descripcion: '',
      precio: 300,
      cantidad: 50,
      imagenUrl: '',
    },
  ];

  filteredProducts: Product[] = [...this.products];
  selectedProduct: Product = this.getEmptyProduct();
  formMode: 'create' | 'edit' = 'create';
  showForm = false;

  onSearch(searchTerm: string) {
    if (!searchTerm.trim()) {
      this.filteredProducts = [...this.products];
      return;
    }

    const term = searchTerm.toLowerCase();
    this.filteredProducts = this.products.filter((product) =>
      product.nombre.toLowerCase().includes(term),
    );
  }

  openAddForm() {
    this.formMode = 'create';
    this.selectedProduct = this.getEmptyProduct();
    this.showForm = true;
  }

  openEditForm(product: Product) {
    this.formMode = 'edit';
    this.selectedProduct = { ...product };
    this.showForm = true;
  }

  saveProduct(product: Product) {
    if (this.formMode === 'create') {
      const newId = Math.max(...this.products.map((p) => p.id || 0)) + 1;
      this.products.push({ ...product, id: newId });
    } else {
      const index = this.products.findIndex((p) => p.id === product.id);
      if (index !== -1) {
        this.products[index] = { ...product };
      }
    }

    this.filteredProducts = [...this.products];
    this.closeForm();
  }

  deleteProduct(product: Product) {
    if (confirm(`¿Eliminar ${product.nombre}?`)) {
      this.products = this.products.filter((p) => p.id !== product.id);
      this.filteredProducts = [...this.products];
    }
  }

  closeForm() {
    this.showForm = false;
    this.selectedProduct = this.getEmptyProduct();
  }

  private getEmptyProduct(): Product {
    return {
      nombre: '',
      descripcion: '',
      precio: 0,
      cantidad: 0,
      imagenUrl: '',
    };
  }
}
