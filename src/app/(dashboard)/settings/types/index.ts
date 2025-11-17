export interface FormData {
  name: string;
  email: string;
  password: string;
  profileImage: File | null;
  profileImageUrl: string;
}

export type FormField = keyof FormData;

export type InputChangeHandler = (field: FormField, value: string) => void;
export type ImageUploadHandler = (
  event: React.ChangeEvent<HTMLInputElement>
) => void;
export type GetInitials = (name: string) => string;
