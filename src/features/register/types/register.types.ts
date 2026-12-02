export interface RegisterRequest {
  firstName: string;
  lastName: string;
  documentNumber: string;
  phoneNumber: string;
  email: string;
  password: string;
  confirmPassword: string;

}

export interface RegisterResponse {
  accessToken?: string;
  message?: string;
}
