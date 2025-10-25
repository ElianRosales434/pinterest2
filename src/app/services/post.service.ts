import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { Post } from '../interfaces/post';

const FIREBASE_DB_URL = 'https://pinterest2-3aa95-default-rtdb.firebaseio.com';

@Injectable({ providedIn: 'root' })
export class PostService {
  private base = `${FIREBASE_DB_URL}/posts`;

  constructor(private http: HttpClient) {}

  getPosts(): Observable<Post[]> {
    return this.http
      .get<Record<string, Post> | null>(`${this.base}.json`)
      .pipe(
        map((res) => {
          if (!res) return [];
          return Object.keys(res).map((k) => ({ id: k, ...(res[k] as Post) }));
        })
      );
  }

  createPost(post: Post) {
    
    return this.http.post<{ name: string }>(`${this.base}.json`, post);
  }
}
