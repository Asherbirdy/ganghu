import { provideHttpClient } from '@angular/common/http'
import { provideHttpClientTesting } from '@angular/common/http/testing'
import { TestBed } from '@angular/core/testing'
import YearEndMeeting from './year-end-meeting'

describe('YearEndMeeting', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YearEndMeeting],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents()
  })

  it('should create the year-end meeting page', () => {
    const fixture = TestBed.createComponent(YearEndMeeting)
    expect(fixture.componentInstance).toBeTruthy()
  })
})
