import { Body, Controller, Get, Post } from '@nestjs/common';

import { CreateCommentDto } from './models/dto/create-comment.dto';
import { CommentsService } from './services/comments.service';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  create(@Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(createCommentDto);
  }

  @Get()
  findAll() {
    return this.commentsService.findAll();
  }
}
