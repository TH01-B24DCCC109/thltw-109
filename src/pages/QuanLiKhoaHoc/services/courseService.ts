import { Course } from "../types/course";

let courses: Course[] = [];

export const getCourses = () => courses;

export const addCourse = (course: Course) => {
  courses.push(course);
};

export const updateCourse = (updated: Course) => {
  courses = courses.map(c => c.id === updated.id ? updated : c);
};

export const deleteCourse = (id: number) => {
  courses = courses.filter(c => c.id !== id);
};