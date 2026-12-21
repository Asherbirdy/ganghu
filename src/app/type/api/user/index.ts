export interface CurrentUser {
  memberId: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface CurrentUserResponse {
  msg: string;
  data: CurrentUser;
}
