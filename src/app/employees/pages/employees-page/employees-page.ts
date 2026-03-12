import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeesToolbar } from '../../components/employees-toolbar/employees-toolbar';
import { EmployeeForm } from '../../components/employee-form/employee-form';
import { EmployeesTable, Employee } from '../../components/employees-table/employees-table';
import { NotificationsDropdownComponent } from '../../../dashboard/components/notifications-dropdown/notifications-dropdown.component';
import { UserDropdownComponent } from '../../../dashboard/components/user-dropdown/user-dropdown.component';

@Component({
  selector: 'app-employees-page',
  imports: [
    CommonModule,
    EmployeesToolbar,
    EmployeesTable,
    EmployeeForm,
    NotificationsDropdownComponent,
    UserDropdownComponent,
  ],
  templateUrl: './employees-page.html',
  styleUrl: './employees-page.css',
})
export class EmployeesPage {
  employees: Employee[] = [
    {
      id: 1,
      nombre: 'Juan',
      apellidoPaterno: 'Pérez',
      apellidoMaterno: 'González',
      telefono: '5551234567',
      curp: 'ROCJ010523HDFLNS09',
    },
    {
      id: 2,
      nombre: 'María',
      apellidoPaterno: 'López',
      apellidoMaterno: 'Martínez',
      telefono: '5551234567',
      curp: 'ROCJ010523HDFLNS09',
    },
  ];

  filteredEmployees: Employee[] = [...this.employees];
  selectedEmployee: Employee = this.getEmptyEmployee();
  formMode: 'create' | 'edit' = 'create';
  showForm = false;

  // Búsqueda
  onSearch(searchTerm: string) {
    if (!searchTerm.trim()) {
      this.filteredEmployees = [...this.employees];
      return;
    }

    const term = searchTerm.toLowerCase();
    this.filteredEmployees = this.employees.filter(
      (employee) =>
        employee.nombre.toLowerCase().includes(term) ||
        employee.apellidoPaterno.toLowerCase().includes(term) ||
        employee.curp.toLowerCase().includes(term),
    );
  }

  // Abrir formulario para agregar
  openAddForm() {
    this.formMode = 'create';
    this.selectedEmployee = this.getEmptyEmployee();
    this.showForm = true;
  }

  // Abrir formulario para editar
  openEditForm(employee: Employee) {
    this.formMode = 'edit';
    this.selectedEmployee = { ...employee };
    this.showForm = true;
  }

  // Guardar empleado (crear o actualizar)
  saveEmployee(employee: Employee) {
    if (this.formMode === 'create') {
      const newId = Math.max(...this.employees.map((e) => e.id || 0)) + 1;
      this.employees.push({ ...employee, id: newId });
    } else {
      const index = this.employees.findIndex((e) => e.id === employee.id);
      if (index !== -1) {
        this.employees[index] = { ...employee };
      }
    }

    this.filteredEmployees = [...this.employees];
    this.closeForm();
  }

  // Eliminar empleado
  deleteEmployee(employee: Employee) {
    if (confirm(`¿Eliminar a ${employee.nombre} ${employee.apellidoPaterno}?`)) {
      this.employees = this.employees.filter((e) => e.id !== employee.id);
      this.filteredEmployees = [...this.employees];
    }
  }

  // Cerrar formulario
  closeForm() {
    this.showForm = false;
    this.selectedEmployee = this.getEmptyEmployee();
  }

  // Empleado vacío
  private getEmptyEmployee(): Employee {
    return {
      nombre: '',
      apellidoPaterno: '',
      apellidoMaterno: '',
      telefono: '',
      curp: '',
    };
  }
}
