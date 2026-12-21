export enum YearEndMeetingIdentityEnum {
  Brother = '弟兄',
  Sister = '姊妹',
  Age7To12 = '7歲~12歲',
  Age6AndUnder = '6歲(含)以下',
  MaleFriend = '男介朋友',
  FemaleFriend = '女介朋友',
}

export interface YearEndMeetingRow {
  name: string
  identity: YearEndMeetingIdentityEnum
  table: string
  car: string
  note: number | string
}

export type YearEndMeetingResponse = YearEndMeetingRow[]
