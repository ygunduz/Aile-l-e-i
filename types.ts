export interface Option {
  label: string;
  value: number;
}

export interface Question {
  id: string;
  text: string;
  groupId?: string; // Links question to a specific sub-group (section)
  options: Option[];
}

export interface Group {
  id: string;
  title: string;
  description?: string;
}

export interface Scale {
  id: string;
  title: string;
  description: string;
  groups: Group[]; // Sub-sections within the scale
  questions: Question[];
}

export interface AnswerState {
  [questionId: string]: number; // Maps question ID to selected value
}

export interface ScaleResult {
  scaleId: string;
  totalScore: number;
  maxPossibleScore: number;
  groupScores: {
    [groupId: string]: {
      score: number;
      maxScore: number;
      title: string;
    };
  };
}