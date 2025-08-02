import { Component, OnInit, OnDestroy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Associate } from '../../_shared/associate';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-add',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatCheckboxModule,
    ReactiveFormsModule
  ],
  templateUrl: './add.html',
  styleUrl: './add.css'
})
export class Add implements OnInit, OnDestroy {


  _form!: FormGroup

  constructor(private service: Associate, private builder: FormBuilder, private ref: MatDialogRef<Add>) {

  }
  ngOnInit(): void {
    this._form = this.builder.group({
      id: this.builder.control({ disabled: true, value: 0 }),
      name: this.builder.control('', Validators.compose([Validators.required, Validators.minLength(5)])),
      address: this.builder.control('', Validators.required),
      cl: this.builder.control(0, Validators.required),
      status: this.builder.control(true),
    });
  }
  ngOnDestroy(): void {
  }

  close() {
    this.ref.close();
  }
}
