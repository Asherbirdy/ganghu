import { provideHttpClient } from '@angular/common/http'
import { provideHttpClientTesting } from '@angular/common/http/testing'
import { TestBed } from '@angular/core/testing'
import GangHuMeetingInfo from './gang-hu-meeting-info'

describe('GangHuMeetingInfo', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GangHuMeetingInfo],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents()
  })

  it('should create the gangHuMeeting-info page', () => {
    const fixture = TestBed.createComponent(GangHuMeetingInfo)
    expect(fixture.componentInstance).toBeTruthy()
  })
})
