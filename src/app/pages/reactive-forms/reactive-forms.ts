import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-forms.html',
  styleUrl: './reactive-forms.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ReactiveForms {
  private fb = inject(FormBuilder);

  public myForm = this.fb.group({
    product: [''],
    cuantity: [0],
    existance: [0]
  });
 }
