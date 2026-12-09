import type { ImageMetadata } from 'astro';
import csapp from './learning-covers/csapp.webp';
import algorithms from './learning-covers/algorithms.webp';
import distributed from './learning-covers/distributed.webp';
import cs336 from './learning-covers/cs336.webp';
import cs329z from './learning-covers/cs329z.webp';
import database from './learning-covers/database.webp';
import linearAlgebra from './learning-covers/linear-algebra.webp';
import basketball from './learning-covers/basketball.webp';

interface Course {
  school: string;
  code?: string;
  title: string;
  description: string;
  href: string;
  cover: ImageMetadata;
  linkLabel?: string;
}

interface LearningSection {
  id: string;
  title: string;
  courses: Course[];
}

export const learningSections: LearningSection[] = [
  {
    id: 'cs',
    title: 'CS',
    courses: [
      {
        school: 'Carnegie Mellon',
        code: 'CS:APP',
        title: 'Computer Systems: A Programmer’s Perspective',
        description: '从程序员视角理解机器级代码、内存与并发。',
        href: 'https://csapp.cs.cmu.edu/',
        cover: csapp,
        linkLabel: '教材主页',
      },
      {
        school: 'MIT',
        code: '6.006',
        title: 'Introduction to Algorithms',
        description: '用数据结构、图算法和动态规划解决问题。',
        href: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
        cover: algorithms,
      },
      {
        school: 'MIT',
        code: '6.5840',
        title: 'Distributed Systems',
        description: '通过实验学习复制、一致性与容错。',
        href: 'https://pdos.csail.mit.edu/6.824/',
        cover: distributed,
      },
    ],
  },
  {
    id: 'llm',
    title: 'LLM',
    courses: [
      {
        school: 'Stanford',
        code: 'CS336',
        title: 'Language Modeling from Scratch',
        description: '从数据准备、模型实现一路做到训练和评估。',
        href: 'https://cs336.stanford.edu/',
        cover: cs336,
      },
      {
        school: 'Stanford',
        code: 'CS329Z',
        title: 'Engineering AI Agents',
        description: '实现检索、工具调用与智能体工作流，并评估效果。',
        href: 'https://cs329z.stanford.edu/',
        cover: cs329z,
      },
    ],
  },
  {
    id: 'data',
    title: 'Data',
    courses: [
      {
        school: 'Carnegie Mellon',
        code: '15-445/645',
        title: 'Intro to Database Systems',
        description: '从存储、索引到查询执行与事务处理。',
        href: 'https://15445.courses.cs.cmu.edu/fall2026/',
        cover: database,
      },
    ],
  },
  {
    id: 'math',
    title: 'Math',
    courses: [
      {
        school: 'MIT',
        code: '18.06',
        title: 'Linear Algebra',
        description: '跟随 Gilbert Strang 学习向量空间、矩阵与特征值。',
        href: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
        cover: linearAlgebra,
      },
    ],
  },
  {
    id: 'basketball',
    title: 'Basketball',
    courses: [
      {
        school: 'UC Berkeley',
        title: 'Basketball',
        description: '从运球、传球和投篮练习进阶到一对一实战。',
        href: 'https://pe.berkeley.edu/courses/sports/basketball',
        cover: basketball,
        linkLabel: '课程大纲',
      },
    ],
  },
];
