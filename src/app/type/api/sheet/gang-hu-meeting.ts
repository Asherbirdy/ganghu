export enum GangHuMeetingIdentityEnum {
  Brother = '弟兄',
  Sister = '姊妹',
  Age7To12 = '7歲~12歲',
  Age6AndUnder = '6歲(含)以下',
  MaleFriend = '男介朋友',
  FemaleFriend = '女介朋友',
}

export interface GangHuMeetingRow {
  districtName: string
  name: string
  identity: GangHuMeetingIdentityEnum
  departure: string
  returnRide: string
  notes: string
  table: string
  busGo: string
  busBlend: string
  cost: number | string
}

export type GangHuMeetingResponse = GangHuMeetingRow[]
