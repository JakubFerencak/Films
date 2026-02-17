import { NgModule } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatTableModule} from '@angular/material/table';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatSortModule} from '@angular/material/sort';




@NgModule({
  declarations: [],
  imports: [MatCardModule,MatButtonModule, MatFormFieldModule, MatInputModule,
     MatIconModule,MatToolbarModule, MatTableModule, MatPaginatorModule, MatSortModule],


exports: [MatCardModule,MatButtonModule, MatFormFieldModule, MatInputModule,
   MatIconModule,MatToolbarModule, MatTableModule, MatPaginatorModule, MatSortModule]
})
export class MaterialModule { }
