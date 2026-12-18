import {
     Controller ,
     Get,
     Post,
     Patch,
     Body,
     Query,
     Param,
    } from '@nestjs/common';

import { CoursesService } from './courses.service.js'
import { CreateCourseDTO } from './DTOs/create-course-dto.js';
import { UpdateCourseDTO } from './DTOs/update-course-dto.js';
@Controller('courses')
export class CoursesController {
    constructor(private readonly coursesService:CoursesService){}
   //createcourse
  @Post("/")
  Createcourse(@Body() body: CreateCourseDTO) {
    return this.coursesService.Create(body);
  }

  //Get course by id
  @Get("/:id")
  GetcourseById(@Param('id') id:string){
     return this.coursesService.getCourse(id);
  }

  //search course by title 
  @Get("/")
  GetcoursebyTitle(@Query('search') title: string){
    return this.coursesService.Search(title);
  }

  //update course
  @Patch("/:id")
  Updatecourse(@Param('id') id:string , @Body() body:UpdateCourseDTO){
    return this.coursesService.Update(id , body);
  }

}
