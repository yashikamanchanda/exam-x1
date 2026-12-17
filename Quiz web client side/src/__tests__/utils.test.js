import { calculateResult, formatTime, formatDuration, getStats, getBadge, getNextBadge } from "../utils.js";

describe("time formatting", () => {
  test("formats seconds with zero padding", () => expect(formatTime(65)).toBe("01:05"));
  test("formats exact minutes", () => expect(formatDuration(120)).toBe("2 minutes"));
  test("formats minutes and remaining seconds", () => expect(formatDuration(150)).toBe("2 min 30 sec"));
});

describe("quiz scoring", () => {
  const quiz = { questions: [
    { correctAnswer: 1 }, { correctAnswer: 0 }, { correctAnswer: 2 }, { correctAnswer: 3 }
  ] };
  test("counts correct, wrong and skipped answers", () => {
    expect(calculateResult(quiz, [1, 2, null, 3])).toMatchObject({
      correct: 2, wrong: 1, skipped: 1, total: 4, percentage: 50, passed: true
    });
  });
  test("marks a score below pass percentage as failed", () => {
    expect(calculateResult(quiz, [1, 2, 1, null]).passed).toBe(false);
  });
  test("handles all correct answers", () => {
    expect(calculateResult(quiz, [1, 0, 2, 3]).percentage).toBe(100);
  });
});

describe("student statistics and badges", () => {
  test("returns zeroed stats for an empty history", () => {
    expect(getStats([])).toEqual({ attempts: 0, average: 0, highest: 0, points: 0, passed: 0 });
  });
  test("calculates average, points and passed attempts", () => {
    expect(getStats([
      { percentage: 80, correct: 4, passed: true },
      { percentage: 40, correct: 2, passed: true },
      { percentage: 20, correct: 1, passed: false }
    ])).toEqual({ attempts: 3, average: 47, highest: 80, points: 70, passed: 2 });
  });
  test("returns badge thresholds and next badge progress", () => {
    expect(getBadge(50)).toBe("Learner");
    expect(getNextBadge(75)).toMatchObject({ name: "Achiever", pointsNeeded: 75, progress: 25 });
    expect(getNextBadge(300)).toBeNull();
  });
});
