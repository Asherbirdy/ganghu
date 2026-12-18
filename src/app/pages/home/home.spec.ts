import { TestBed } from '@angular/core/testing';
import { ENVIRONMENT } from '../../core/tokens/environment';
import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        {
          provide: ENVIRONMENT,
          useValue: {
            NG_APP_ENV: 'DEV',
          },
        },
      ],
    }).compileComponents();
  });

  it('should create the home page', () => {
    const fixture = TestBed.createComponent(Home);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the current ENV value', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('DEV');
  });
});
