export interface ApiUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  rol: string;
  documentNumber?: string;
  phoneNumber?: string;
}