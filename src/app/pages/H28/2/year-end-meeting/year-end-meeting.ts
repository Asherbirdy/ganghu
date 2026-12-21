import { JsonPipe } from '@angular/common'
import { Component } from '@angular/core'
import { useSheetApi } from '@/app/core/services/api'
import { useAsyncState } from '@/app/core/helpers/use-async-state'
import type { YearEndMeetingResponse } from '@/app/type/api/sheet'

@Component({
  selector: 'app-year-end-meeting',
  imports: [JsonPipe],
  templateUrl: './year-end-meeting.html',
  styleUrl: './year-end-meeting.css',
})
export default class YearEndMeeting {
  private readonly sheetApi = useSheetApi()

  protected readonly meetingReq = useAsyncState<YearEndMeetingResponse>(
    () => this.sheetApi.yearEndMeeting(),
    { immediate: true },
  )

  protected reload(): void {
    void this.meetingReq.run().catch(() => undefined)
  }
}
