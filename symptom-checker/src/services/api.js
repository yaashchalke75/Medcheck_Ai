import { analyzeSymptoms } from "./mockData";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export async function fetchSymptomAnalysis(symptomIds) {
  await delay(1800);
  if (!symptomIds || symptomIds.length === 0) {
    throw new Error("Please select at least one symptom.");
  }
  const results = analyzeSymptoms(symptomIds);
  return results;
}
