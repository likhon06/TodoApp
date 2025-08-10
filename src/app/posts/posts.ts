import { Component, inject, OnInit } from '@angular/core';
import { Post } from '../models/post/post';
import { PostsService } from '../services/posts.service';
import { RouterLink } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { PostFormService } from '../services/post-form.service';

@Component({
  selector: 'app-posts',
  imports: [RouterLink],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts {
  postsService = inject(PostsService);
  posts = new BehaviorSubject<Post[]>([]);
  postFormService = inject(PostFormService);

  constructor() {
    this.loadPosts();
  }

  async onUpdate(post: Post) {
    this.postFormService.postsForm.patchValue(post);
    await this.postsService.updatePost(post);
  }
  async onDelete(id: number) {
    console.log('Deleting post:', id);
    await this.postsService.deletePost(id);
    this.loadPosts();
  }

  async loadPosts() {
    const posts = await this.postsService.getPosts();
    if (posts) {
      this.posts.next(posts);
    }
  }
}
