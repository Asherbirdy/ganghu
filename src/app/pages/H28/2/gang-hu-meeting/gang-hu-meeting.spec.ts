import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import GangHuMeeting from './gang-hu-meeting'

describe('GangHuMeeting', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GangHuMeeting],
      providers: [provideRouter([])],
    }).compileComponents()
  })

  it('should create the gangHuMeeting page', () => {
    const fixture = TestBed.createComponent(GangHuMeeting)
    expect(fixture.componentInstance).toBeTruthy()
  })
})
