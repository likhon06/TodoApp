import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PostsService } from '../services/posts.service';
import { Post } from '../models/post/post';
import { PostFormService } from '../services/post-form.service';

@Component({
  selector: 'app-add-post',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './add-post.html',
  styleUrl: './add-post.css',
})
export class AddPost {
  private postsService = inject(PostsService);
  private router = inject(Router);
  postFormService = inject(PostFormService);

  onSubmit() {
    if (this.postFormService.postsForm.valid) {
      console.log("Form Value", this.postFormService.postsForm.value);
      this.postsService.addPost(this.postFormService.postsForm.value as Post).then((res: any) => {
        console.log('Post Added :', res);
        this.postFormService.resetForm();
        this.router.navigate(['/']);
      });
    }
  }
}
