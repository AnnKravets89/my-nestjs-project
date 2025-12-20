import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsEnum,
  IsInt,
  IsNotIn,
  IsOptional,
  IsString,
  Length,
  Matches,
  Max,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator';

import { TransformHelper } from '../../../../../common/helpers/transform.helper';
import { GenderEnum } from '../../enums/gender.enum';

export class CarBaseReqDTO {
  @Transform(TransformHelper.trim)
  @IsString()
  @Length(3, 50)
  producer: string;

  @Transform(TransformHelper.trim)
  @IsString()
  @Length(3, 50)
  model: string;

  @Type(() => Number)
  @ApiProperty({ example: 2021 })
  @IsInt()
  @Min(1900)
  year: number;
}

export class UserBaseReqDto {
  @Transform(TransformHelper.trim)
  @IsString()
  @Length(3, 50)
  name: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  age?: number;

  @ApiProperty({ example: 'string@test.com' })
  @Transform(TransformHelper.trim)
  @ValidateIf((obj) => !obj.phone)
  @IsString()
  @IsEmail()
  email: string;

  @Transform(TransformHelper.trim)
  @ValidateIf((obj) => !obj.email)
  @IsString()
  phone: string;

  @IsEnum(GenderEnum)
  @IsOptional()
  gender: GenderEnum;

  @IsBoolean()
  @IsOptional()
  isStudent: boolean = false;

  @ApiProperty({ example: '12qw4qeASD' })
  @Transform(TransformHelper.trim)
  @IsNotIn(['password', '12345678', 'qwerty'])
  @IsString()
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, {
    message:
      'Password must contain at least 1 character, 1 number and be at least 8 characters long',
  })
  password: string;

  @ValidateNested()
  @IsArray()
  @Type(() => CarBaseReqDTO)
  cars: CarBaseReqDTO[];
}
