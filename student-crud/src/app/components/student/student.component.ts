import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { StudentService, Student } from '../../services/student.service';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent implements OnInit {
  students: Student[] = [];
  studentForm: Student = {
    Student_name: '',
    City: '',
    Address: '',
    Birthdate: '',
    IsActive: false
  };
  isEdit = false;
  selectedId: number | null = null;
  cities = ['Pune', 'Mumbai', 'Delhi', 'Nagpur'];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
  this.studentService.getStudents().subscribe({
    next: (data) => {
      this.students = data;
    },
    error: (e) => console.error('Error loading students:', e) 
  });
}

  onSubmit(): void {
    if (this.isEdit && this.selectedId !== null) {
      this.studentService.updateStudent(this.selectedId, this.studentForm).subscribe(() => {
        alert("student updated succesfully")
        this.resetForm();
        this.loadStudents();
      });
    } else {
      this.studentService.addStudent(this.studentForm).subscribe(() => {
         alert("student added succesfully")
        this.resetForm();
        this.loadStudents();
      });
    }
  }

  editStudent(student: Student): void {
  this.isEdit = true;
  this.selectedId = student.Student_id!; 
  this.studentForm = { ...student };
}

  deleteStudent(id: number): void {
  if (confirm('Are you sure you want to delete this student?')) { 
    this.studentService.deleteStudent(id).subscribe({
      next: () => {
        this.loadStudents();
         alert("student deleted succesfully")
      },
      error: (e) => console.error('Error deleting student:', e)
    });
  } 
}

  resetForm(): void {
    this.studentForm = {
      Student_name: '',
      City: '',
      Address: '',
      Birthdate: '',
      IsActive: false
    };
    this.isEdit = false;
    this.selectedId = null;
  }
}
