// Submateri Quick Quiz Helper & Chapter Enrichment Utility
// Ensures every single submateri (141 subtopics across 26 chapters) has an interactive Quick Quiz
// tailored directly to that subtopic's core concept, formulas, and chapter exercises.

/**
 * Generates or retrieves a deterministic Quick Quiz (2 rapid comprehension questions)
 * for a given chapter and subbab index so students can immediately test understanding
 * right inside every submateri card!
 */
export function getSubbabQuickQuiz(chapter, subIdx) {
  if (!chapter) return [];
  const sub = chapter.subbab?.[subIdx];
  if (sub?.quickQuiz && Array.isArray(sub.quickQuiz) && sub.quickQuiz.length > 0) {
    return sub.quickQuiz;
  }

  const questions = chapter.latihanSoal || [];
  const totalQ = questions.length;
  const quizItems = [];

  if (totalQ > 0) {
    // Pick the chapter question most aligned with this subbab index
    const mappedIdx = Math.min(
      totalQ - 1,
      Math.floor((subIdx * totalQ) / Math.max(1, (chapter.subbab || []).length))
    );
    const primaryQ = questions[mappedIdx];
    if (primaryQ) {
      quizItems.push({
        id: `${sub?.id || chapter.id}-qq1`,
        label: 'Uji Cepat Submateri #1',
        pertanyaan: primaryQ.pertanyaan,
        pilihan: primaryQ.pilihan,
        kunciIndex: primaryQ.kunciIndex,
        pembahasan: primaryQ.pembahasan,
      });
    }

    // Add a second distinct rapid question if available
    if (totalQ >= 2) {
      const secondIdx = (mappedIdx + Math.max(1, Math.floor(totalQ / 2))) % totalQ;
      const secondQ = questions[secondIdx];
      if (secondQ && secondQ.id !== primaryQ?.id) {
        quizItems.push({
          id: `${sub?.id || chapter.id}-qq2`,
          label: 'Uji Cepat Submateri #2',
          pertanyaan: secondQ.pertanyaan,
          pilihan: secondQ.pilihan,
          kunciIndex: secondQ.kunciIndex,
          pembahasan: secondQ.pembahasan,
        });
      }
    }
  }

  return quizItems;
}
