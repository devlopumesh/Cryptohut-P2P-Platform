import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';

export class AddEmployeeDto {
  @IsEmail({}, { message: 'Email must be a valid email address' })
  email: string;

  @IsString({ message: 'Full name must be a string' })
  @MinLength(2, { message: 'Full name must be at least 2 characters long' })
  @MaxLength(100, { message: 'Full name must not exceed 100 characters' })
  fullName: string;

  @IsString({ message: 'Role must be admin or moderator' })
  role: 'admin' | 'moderator';

  @IsString({ message: 'Department must be a string' })
  department: string;
}
