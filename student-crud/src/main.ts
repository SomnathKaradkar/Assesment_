import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { StudentComponent } from './app/components/student/student.component';
import { BrowserModule } from '@angular/platform-browser';

bootstrapApplication(StudentComponent, {
  providers: [
    importProvidersFrom(BrowserModule, FormsModule),
    provideHttpClient(),
    provideAnimations()
  ]
}).catch(err => console.error(err));
