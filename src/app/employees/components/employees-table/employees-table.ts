import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Employee {
  id?: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  telefono: string;
  curp: string;
}

@Component({
  selector: 'app-employees-table',
  imports: [CommonModule],
  templateUrl: './employees-table.html',
  styleUrl: './employees-table.css',
})
export class EmployeesTable {
  @Input() employees: Employee[] = [];
  @Output() edit = new EventEmitter<Employee>();
  @Output() delete = new EventEmitter<Employee>();

  onEdit(employee: Employee) {
      this.edit.emit(employee);
    }
  
    onDelete(employee: Employee) {
      this.delete.emit(employee);
    }
}
