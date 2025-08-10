import { Routes } from '@angular/router';
import { About } from './about/about';
import { AddPost } from './add-post/add-post';
import { Posts } from './posts/posts';
import { UpdatePost } from './update-post/update-post';

export const routes: Routes = [
    {
        path: '',
        component: Posts,
    },
    {
        path: 'add-post',
        component: AddPost,
    },
    {
        path: 'update-post/:id',
        component: UpdatePost,
    },
    {
        path: 'about',
        component: About
    }
];
