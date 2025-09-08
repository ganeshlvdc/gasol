export interface Question {
  id: string;
  title: string;
  text: string;
  variables: string[];
  pythonCode: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  assignments: Assignment[];
}