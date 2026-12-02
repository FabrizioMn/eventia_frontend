export interface AuthUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  rol: string;
  documentNumber?: string;
  phoneNumber?: string;
}