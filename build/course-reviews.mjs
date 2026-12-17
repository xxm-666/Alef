// Keep this in sync with the beginner dictionary in StudyContent.
export function freeVocabularyIDs({ words, learningPath }) {
  const pathIDs = new Set(learningPath.flatMap((stage) => stage.wordIds));
  return new Set(words.filter((word) => word.difficulty === 'beginner' || pathIDs.has(word.id))
    .map((word) => word.id));
}

// Annotate lesson items before splitting the course files. Keep the smaller
// prompt index available without loading every course on the home screen.
export function indexCourseReviews(stages, freeWordIDs) {
  const courseExpressions = [];
  const courseWordPrompts = [];
  const expressions = new Map();
  for (const stage of stages) {
    const introductory = stage.code === 'Pre-A1' || stage.code === 'A1';
    for (const unit of stage.units) {
      for (const lesson of unit.lessons) {
        const seen = new Set();
        lesson.activeVocab.forEach((item, index) => {
          const prompt = { lessonID: lesson.id, lessonTitle: lesson.title, stageCode: stage.code, index, item };
          if (item.wordId) {
            // No second schedule. The free edition may reuse only the course prompt.
            if (!freeWordIDs.has(item.wordId)) courseWordPrompts.push(prompt);
            return;
          }
          const hebrew = item.hebrew.trim().normalize('NFC');
          // Isolated letter forms, syllables and bound prefixes stay in the lesson.
          if (introductory && /^[א-ת]\p{M}*־?$/u.test(hebrew)) {
            item.practiceOnly = true;
            return;
          }
          // Preserve existing A2–C2 IDs. Introductory units repeat the same item
          // across several lessons, which should all advance one schedule.
          const id = `${introductory ? unit.id : lesson.id}|${hebrew}`;
          const previous = expressions.get(id);
          if (seen.has(id) || (previous && ['unpointed', 'meaningZh', 'transliteration']
            .some((key) => previous[key] !== item[key]))) {
            throw new Error(`Conflicting course expression: ${id} in ${lesson.id}`);
          }
          seen.add(id);
          expressions.set(id, item);
          item.expressionID = id;
          courseExpressions.push(prompt);
        });
      }
    }
  }
  return { courseExpressions, courseWordPrompts };
}

export function courseReviewKeys({ courseExpressions, courseWordPrompts }) {
  return [...courseExpressions, ...courseWordPrompts].map(({ lessonID, index, item }) =>
    [lessonID, index, item.wordId ?? item.expressionID]);
}
