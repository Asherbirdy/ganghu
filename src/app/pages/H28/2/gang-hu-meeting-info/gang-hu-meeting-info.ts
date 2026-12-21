import { JsonPipe } from '@angular/common'
import { Component } from '@angular/core'
import { useSheetApi } from '@/app/core/services/api'
import { useAsyncState } from '@/app/core/helpers/use-async-state'
import type { GangHuMeetingResponse } from '@/app/type/api/sheet'

@Component({
  selector: 'app-gang-hu-meeting-info',
  imports: [JsonPipe],
  templateUrl: './gang-hu-meeting-info.html',
  styleUrl: './gang-hu-meeting-info.css',
})
export default class GangHuMeetingInfo {
  private readonly sheetApi = useSheetApi()

  protected readonly meetingReq = useAsyncState<GangHuMeetingResponse>(
    () => this.sheetApi.gangHuMeeting(),
    { immediate: true },
  )

  protected reload(): void {
    void this.meetingReq.run().catch(() => undefined)
  }
}
