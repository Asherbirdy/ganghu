import type { Observable } from 'rxjs'
import { useGoogleSheetRequest } from '@/app/core/services/api/request-config'
import type { GangHuMeetingResponse, YearEndMeetingResponse } from '@/app/type/api/sheet'

const YEAR_END_MEETING_PATH = '/AKfycbxKQORHGlKAO0BiKCVEN6rSaX6D-Fce8Cz5Un6RqVENtoIrRjuvx-55MttyT8L5D7uTnQ/exec'
const GANG_HU_MEETING_PATH = '/AKfycbyqICYw6rPQZr5ESK6QVHDUUEus1rIuAizf1Hyk6Hy4xXXO-IYhCQ5fNFYoDoC7P6Znmg/exec'

export function useSheetApi() {
  const sheetRequest = useGoogleSheetRequest()

  return {
    yearEndMeeting(): Observable<YearEndMeetingResponse> {
      return sheetRequest.get<YearEndMeetingResponse>(YEAR_END_MEETING_PATH)
    },
    gangHuMeeting(): Observable<GangHuMeetingResponse> {
      return sheetRequest.get<GangHuMeetingResponse>(GANG_HU_MEETING_PATH)
    },
  }
}
