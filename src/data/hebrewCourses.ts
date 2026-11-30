import type { CourseStage } from '../types/hebrew';
import { PRE_A1_COURSE } from './courses/preA1';
import { A1_COURSE } from './courses/a1';
import { A2_COURSE } from './courses/a2';
import { B1_COURSE } from './courses/b1';
import { B2_COURSE } from './courses/b2';
import { C1_COURSE } from './courses/c1';
import { C2_COURSE } from './courses/c2';

export const HEBREW_COURSES: CourseStage[] = [
  PRE_A1_COURSE, A1_COURSE, A2_COURSE, B1_COURSE, B2_COURSE, C1_COURSE, C2_COURSE,
];
