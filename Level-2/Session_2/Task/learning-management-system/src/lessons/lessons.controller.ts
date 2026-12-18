import {
     Controller ,
     Get,
     Post,
     Patch,
     Body,
     Query,
     Param,
     Delete,
    } from '@nestjs/common';

import { LessonsService } from './lessons.service.js'
import { CreateLessonDTO } from './DTOs/create-lesson-dto.js';
import { UpdateLessonDTO } from './DTOs/update-lesson-dto.js';
@Controller('courses')
export class LessonsController {
    constructor(private readonly lessonsServices:LessonsService){}
   //createLesson
  @Post("/:courseId/lessons")
  Createcourse(@Body() body: CreateLessonDTO , @Param('courseId') courseId:string) {
    return this.lessonsServices.Create(body,courseId);
  }


  //get lessons whitin a course 
  @Get("/:courseId/lessons")
  GetcoursebyTitle(@Param('courseId') courseId:string){
    return this.lessonsServices.getlesson(courseId);
  }

  //reorder lessons
  @Patch("/:courseId/lessons/reorder")
  Updatecourse(@Param('courseId') id:string){
    return this.lessonsServices.ChangeOrder(id);
  }

  //delete lesson
  @Delete("/lessons/:id")
  DeleteLesson(@Param('id') id:string){
    return this.lessonsServices.Delete(id);
  }

}
