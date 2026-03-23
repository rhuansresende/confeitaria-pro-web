import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [CommonModule, FormsModule, FlexLayoutModule, ReactiveFormsModule],
  exports: [CommonModule, FormsModule, FlexLayoutModule, ReactiveFormsModule],
})
export class SharedModule {}
