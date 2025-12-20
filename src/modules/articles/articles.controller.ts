import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';

import { CreateArticleDto } from './models/dto/create-article.dto';
import { UpdateArticleDto } from './models/dto/update-article.dto';
import { ArticlesService } from './services/articles.service';

@Controller('articles')
export class ArticlesController {
  constructor(private readonly usersService: ArticlesService) {}

  @ApiBearerAuth()
  @Post()
  create(@Body() dto: CreateArticleDto) {
    return this.usersService.create(dto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @ApiBearerAuth()
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateArticleDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
