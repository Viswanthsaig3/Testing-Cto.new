import { ApiProperty } from '@nestjs/swagger';

export class ResponseDto<T> {
  @ApiProperty()
  success: boolean;

  @ApiProperty()
  message: string;

  @ApiProperty()
  data: T;

  static success<T>(data: T, message: string = 'Success'): ResponseDto<T> {
    return {
      success: true,
      message,
      data,
    };
  }

  static error(message: string): ResponseDto<null> {
    return {
      success: false,
      message,
      data: null,
    };
  }
}
