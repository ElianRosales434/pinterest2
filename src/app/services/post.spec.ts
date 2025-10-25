import { TestBed } from '@angular/core/testing';

import * as PostModule from './post';

describe('Post', () => {
  let service: any;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    const PostToken = (PostModule as any).Post || (PostModule as any).default || (PostModule as any);
    service = TestBed.inject(PostToken);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
