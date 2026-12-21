import type { IdentityEnum } from '@/app/enum/IdentityEnum'

export interface YearEndMeetingRow {
  name: string
  identity: IdentityEnum
  table: string
  car: string
  note: number | string
}

export type YearEndMeetingResponse = YearEndMeetingRow[]
