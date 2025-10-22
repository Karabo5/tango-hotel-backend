export interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  contact: string;
  created_at?: string;
}

export interface NewUser {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  contact: string;
}
