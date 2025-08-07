export interface UserResponse {
  name: string;
  email: string;
}
export interface LoginResponse {
  token: string;
  user: UserResponse;
}
export interface DataResponse {
  message: string;
  data: LoginResponse;
}
