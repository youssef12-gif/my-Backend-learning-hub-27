import { Injectable } from '@nestjs/common';
import { NotFoundException } from '@nestjs/common';
import { CreateLessonDTO } from './DTOs/create-lesson-dto.js';
import { UpdateLessonDTO } from './DTOs/update-lesson-dto.js';

type LessonType = {
    id: number,
    title: string,
    content: string,
    order: number,
    courseId: number
}

@Injectable()
export class LessonsService {
  private lessons: LessonType[] = [
    {
        id: 1,
        title: "Introduction to Programming",
        content: "Learn what programming is and understand basic programming concepts.",
        order: 1,
        courseId: 1
    },
    {
        id: 2,
        title: "Variables and Data Types",
        content: "Understand variables, strings, numbers, booleans, and how to store data.",
        order: 2,
        courseId: 1
    },
    {
        id: 3,
        title: "Introduction to HTML",
        content: "Learn HTML elements, tags, attributes, and basic page structure.",
        order: 1,
        courseId: 2
    },
    {
        id: 4,
        title: "Introduction to NestJS",
        content: "Understand NestJS architecture, modules, controllers, and services.",
        order: 1,
        courseId: 3
    },
    {
        id: 5,
        title: "Working with Databases",
        content: "Learn database fundamentals, SQL queries, and relationships.",
        order: 1,
        courseId: 4
    }
];
Create({ title, content , order}: CreateLessonDTO , courseId:string) {
    const newLesson: LessonType = {
    id: this.lessons.length + 1,
    title:title,
    content:content,
    order:order,
    courseId:parseInt(courseId)
    };

    this.lessons.push(newLesson);
    return newLesson;
  }

   // Get all lessons 
  getlesson(courseId: string) {
    const lesson = this.lessons.filter((c) => c.courseId === parseInt(courseId));

    if (!lesson) {
      throw new NotFoundException('Product not found');
    }

    return lesson;
  }

  //Delete lesson
  Delete(id:string){
    const lessonID = parseInt(id);
    const lesson = this.lessons.find((l) => l.id = lessonID);

    if (!lesson) {
      throw new NotFoundException('lesson not found');
    }    

    this.lessons.splice(lessonID , 1);

    return {message : "deleted" , 
      data : lesson
    }
  }

  ChangeOrder(courseId: string){
    const courseID = parseInt(courseId);
    let operation:boolean = false
    this.lessons.forEach(lesson => {
       if(lesson.courseId === courseID){
         //reorder
         operation ? lesson.order + 2 : lesson.order -2;
       }
    });
    return {message: "Reordered"};
  }
}
