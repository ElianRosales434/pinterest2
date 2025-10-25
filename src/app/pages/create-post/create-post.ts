
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../services/post.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-post.html',
  styleUrl: './create-post.css',
})
export class CreatePost {
  title = '';
  imageUrl = '';
  description = '';

  constructor(private postService: PostService, private router: Router) {}

  submit(): void {
    const payload = { title: this.title, imageUrl: this.imageUrl, description: this.description };
    this.postService.createPost(payload as any).subscribe(() => this.router.navigateByUrl('/'));
  }

  cancel(): void {
    this.router.navigateByUrl('/');
  }
}
