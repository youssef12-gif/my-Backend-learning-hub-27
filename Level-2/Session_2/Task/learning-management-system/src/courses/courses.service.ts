import { Injectable } from '@nestjs/common';
import { NotFoundException } from '@nestjs/common';
import { CreateCourseDTO } from './DTOs/create-course-dto.js';
import { UpdateCourseDTO } from './DTOs/update-course-dto.js';

type CoursesType = {
    id:number;
    title:string;
    description:string;
    instructor:string;
    category:string;
    duration:number;
}

@Injectable()
export class CoursesService {
   private courses: CoursesType[] = [
    {
        id:1,
        title: "Introduction to Programming",
        description: "Learn programming fundamentals using JavaScript.",
        instructor: "Ahmed Hassan",
        category: "Programming",
        duration: 20
    },
    {
        id:2,
        title: "Web Development",
        description: "Learn HTML, CSS, and JavaScript to build websites.",
        instructor: "Sarah Ali",
        category: "Web Development",
        duration: 35
    },
    {
        id:2,
        title: "Backend Development with NestJS",
        description: "Build scalable backend applications using NestJS.",
        instructor: "Mohamed Salah",
        category: "Backend",
        duration: 40
    },
    {
        id:3,
        title: "Database Fundamentals",
        description: "Understand SQL, database design, and relationships.",
        instructor: "Omar Khaled",
        category: "Database",
        duration: 25
    },
    {
        id:4,
        title: "Operating Systems",
        description: "Learn processes, threads, memory, and scheduling.",
        instructor: "Mariam Adel",
        category: "Computer Science",
        duration: 30
    }
];

  Create({ title, description , instructor , category , duration}: CreateCourseDTO) {
    const newCourse: CoursesType = {
    id: this.courses.length + 1,
    title:title,
    description:description,
    instructor:instructor,
    category:category,
    duration:duration
    };

    this.courses.push(newCourse);
    return newCourse;
  }

   // Get course By ID
  getCourse(id: string) {

    const course = this.courses.find((c) => c.id === parseInt(id));
    console.log(course);
    if (!course) {
      throw new NotFoundException('Product not found');
    }

    return course;
  }

  // Search course By Title
  Search(title: string) {
    return this.courses.filter((p) =>
      p.title.toLowerCase().includes(title.toLowerCase()),
    );
  }

  // Update course
   Update(id: string, updatecourseDto: UpdateCourseDTO) {
    const idx = this.courses.findIndex((c) => c.id === parseInt(id));
    if (idx == -1) {
      throw new NotFoundException('course not found');
    }
    let updated = {...this.courses[idx] , ...updatecourseDto}
    console.log(updated);
    this.courses[idx] = updated;
    return { message: 'course updated' };
  }
}
