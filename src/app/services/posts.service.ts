import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Post } from '../models/post/post';
import { SupabaseClient } from '@supabase/supabase-js';
import { createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private http = inject(HttpClient);
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(
      environment.supabase.url,
      environment.supabase.anonKey
    );
  }

  async updatePost(post: Post) {
    const { data, error } = await this.supabase.from('posts').update(post).eq('id', post.id);;
    if (error) {
      console.error('Error updating post:', error);
    }
    return data;
  }

  async deletePost(id: number) {
    const { data, error } = await this.supabase
      .from('posts')
      .delete()
      .eq('id', id);
    if (error) throw error;
    return data;
  }

  async addPost(post: Post) {
    const { data, error } = await this.supabase.from('posts').insert(post);
    if (error) {
      console.error('Error adding post:', error);
    }
    return data;
  }

  async getPosts() {
    const { data, error } = await this.supabase.from('posts').select('*');
    if (error) {
      console.error('Error getting posts:', error);
    }
    return data;
  }
}
