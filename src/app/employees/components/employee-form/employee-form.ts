import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../employees-table/employees-table';

@Component({
  selector: 'app-employee-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {
  @Input() employee: Employee = {
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    telefono: '',
    curp: ''
  };

  @Input() mode: 'create' | 'edit' = 'create';
  @Input() visible = false;
    
  @Output() save = new EventEmitter<Employee>();
  @Output() close = new EventEmitter<void>();
  
  onSubmit() {
    this.save.emit(this.employee);
  }
  
  onClose() {
    this.close.emit();
  }
}
