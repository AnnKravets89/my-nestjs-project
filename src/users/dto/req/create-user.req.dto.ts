import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  //@ApiProperty({ example: 'Anna', description: 'The name of the user' })
  readonly name: string;
  //@ApiProperty({ example: 30, description: 'The age in years of the user' })
  readonly age: number;
  // @ApiProperty({
  //   example: 'test@email.com',
  //   description: 'The email of the user',
  // })
  readonly email: string;
  // @ApiProperty({
  //   example: 'P@ssword1!',
  //   description: 'The password of the user',
  // })
  readonly password: string;
}
