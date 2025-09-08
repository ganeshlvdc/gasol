import { Course } from '../types';

export const mockData: Course[] = [
  {
    id: '1',
    title: 'Engineering Mathematics I',
    description: 'Fundamental mathematical concepts for engineering applications including calculus, algebra, and geometry.',
    assignments: [
      {
        id: '1',
        title: 'Week 1 Assignment',
        description: 'Basic calculus and area calculations',
        questions: [
          {
            id: '1',
            title: 'Question 1: Rectangle Area',
            text: 'Calculate the area of a rectangle with length {var1} and width {var2}.',
            variables: ['length', 'width'],
            pythonCode: 'result = var1 * var2\nprint(f"The area is {result} square units")'
          },
          {
            id: '2',
            title: 'Question 2: Circle Area',
            text: 'Calculate the area of a circle with radius {var1}.',
            variables: ['radius'],
            pythonCode: 'import math\nresult = math.pi * (var1 ** 2)\nprint(f"The area is {result:.2f} square units")'
          }
        ]
      },
      {
        id: '2',
        title: 'Week 2 Assignment',
        description: 'Volume calculations and 3D geometry',
        questions: [
          {
            id: '3',
            title: 'Question 1: Sphere Volume',
            text: 'Calculate the volume of a sphere with radius {var1}.',
            variables: ['radius'],
            pythonCode: 'import math\nresult = (4/3) * math.pi * (var1 ** 3)\nprint(f"The volume is {result:.2f} cubic units")'
          }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Physics I',
    description: 'Introduction to classical mechanics, thermodynamics, and wave physics.',
    assignments: [
      {
        id: '3',
        title: 'Week 1 Assignment',
        description: 'Kinematics and motion calculations',
        questions: [
          {
            id: '4',
            title: 'Question 1: Velocity Calculation',
            text: 'An object travels a distance of {var1} meters in {var2} seconds. Calculate its average velocity.',
            variables: ['distance', 'time'],
            pythonCode: 'result = var1 / var2\nprint(f"The average velocity is {result:.2f} m/s")'
          }
        ]
      }
    ]
  }
];