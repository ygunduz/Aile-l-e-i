import { Scale, AnswerState, ScaleResult } from '../types';

export const calculateScaleResult = (scale: Scale, answers: AnswerState): ScaleResult => {
  let totalScore = 0;
  let maxPossibleScore = 0;
  
  const groupScores: ScaleResult['groupScores'] = {};

  // Initialize group scores
  scale.groups.forEach(group => {
    groupScores[group.id] = {
      score: 0,
      maxScore: 0,
      title: group.title
    };
  });

  scale.questions.forEach(question => {
    const answerValue = answers[question.id];
    
    // Find max possible value for this question
    const maxOptionValue = Math.max(...question.options.map(o => o.value));

    // If answer exists (it should, as we force completion), add to totals
    if (answerValue !== undefined) {
      totalScore += answerValue;
      maxPossibleScore += maxOptionValue;

      if (question.groupId && groupScores[question.groupId]) {
        groupScores[question.groupId].score += answerValue;
        groupScores[question.groupId].maxScore += maxOptionValue;
      }
    }
  });

  return {
    scaleId: scale.id,
    totalScore,
    maxPossibleScore,
    groupScores
  };
};