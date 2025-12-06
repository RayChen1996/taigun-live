import { ApiProperty } from '@nestjs/swagger';

export class ResponseDto<T> {
  @ApiProperty({ description: '狀態碼' })
  code: number;

  @ApiProperty({ description: '訊息' })
  message: string;

  @ApiProperty({ description: '資料' })
  data?: T;
}
