import { Component, inject } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { updatePostType } from '../models/post/post';
import { PostsService } from '../services/posts.service';
import { PostFormService } from '../services/post-form.service';

@Component({
  selector: 'app-update-post',
  imports: [ReactiveFormsModule],
  templateUrl: './update-post.html',
  styleUrl: './update-post.css',
})
export class UpdatePost {
  router = inject(Router);
  postsService = inject(PostsService);
  postFormService = inject(PostFormService);
  id: number = 0;
  constructor() {
    this.id = Number(window.location.pathname.split('/').pop());
  }

  onSubmit() {
    console.log(this.postFormService.postsForm.value);
    
    if (this.postFormService.postsForm.valid) {
      this.postsService
        .updatePost({...this.postFormService.postsForm.value, id: this.id})
        .then((res: any) => {
          console.log('Post Updated:', res);
          this.postFormService.resetForm();
          this.router.navigate(['/']);
        })
        .catch((error) => {
          console.error('Error updating post:', error);
        });
    }
  }

  onCancel() {
    this.router.navigate(['/']);
  }
}
