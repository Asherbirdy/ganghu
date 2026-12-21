import type { Observable } from 'rxjs'
import { useGoogleSheetRequest } from '@/app/core/services/api/request-config'
import type { YearEndMeetingResponse } from '@/app/type/api/sheet'

const SHEET_EXEC_PATH = '/AKfycbxKQORHGlKAO0BiKCVEN6rSaX6D-Fce8Cz5Un6RqVENtoIrRjuvx-55MttyT8L5D7uTnQ/exec'

export function useSheetApi() {
  const sheetRequest = useGoogleSheetRequest()

  return {
    yearEndMeeting(): Observable<YearEndMeetingResponse> {
      return sheetRequest.get<YearEndMeetingResponse>(SHEET_EXEC_PATH)
    },
  }
}
