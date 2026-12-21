import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { User } from './user';

describe('User', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [User],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('should create the user page', () => {
    const fixture = TestBed.createComponent(User);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
