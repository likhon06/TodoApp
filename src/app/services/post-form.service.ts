import { Injectable, inject } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormBuilder, FormControl, Validators } from '@angular/forms';


@Injectable({
  providedIn: 'root',
})
export class PostFormService {

  postsForm : FormGroup;
  constructor(private fb : FormBuilder) {
    this.postsForm = this.fb.group({
        userId: new FormControl(1, [Validators.required, Validators.min(1)]),
        title: new FormControl('', [Validators.required, Validators.minLength(3)]),
        body: new FormControl('', [Validators.required, Validators.minLength(10)]),
    });
  }

  resetForm() {
    this.postsForm.reset();
  }


}
