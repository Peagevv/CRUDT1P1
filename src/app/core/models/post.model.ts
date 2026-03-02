export interface Post {
  _id?: string;      // CrudCrud lo genera automáticamente
  userId: number;
  title: string;
  body: string;
}