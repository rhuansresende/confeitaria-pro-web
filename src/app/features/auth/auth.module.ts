import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './pages/login/login.component';
import { AuthRoutingModule } from './auth-routing.module';
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  imports: [AuthRoutingModule, CommonModule, FormsModule, SharedModule],
  declarations: [LoginComponent],
  providers: [],
})
export class AuthModule {}
