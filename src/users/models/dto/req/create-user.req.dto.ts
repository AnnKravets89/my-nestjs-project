import { PickType } from '@nestjs/swagger';

import { UserBaseReqDto } from './user-base.req.dto';

export class CreateUserDto extends PickType(UserBaseReqDto, [
  'name',
  'age',
  'email',
  'phone',
  'password',
  'gender',
  'isStudent',
  'cars',
]) {}
