export type SeverityLevel = "Low" | "Moderate" | "High";

export interface AssessmentResult {
  severity: SeverityLevel;
  score: number;
  confidence: number;
  reasoning: string[];
  estimatedWait: number;
  priority: number;
}

const HIGH_KEYWORDS = [
  "chest pain", "difficulty breathing", "shortness of breath", "unconscious",
  "severe bleeding", "stroke", "heart attack", "seizure", "cannot breathe",
  "crushing", "unbearable", "radiating pain", "paralysis", "vomiting blood",
  "loss of consciousness", "anaphylaxis", "allergic reaction", "severe head injury",
  "trauma", "accident", "broken bone", "fracture", "severe burn", "blood pressure",
  "collapsed", "fainting", "fainted", "high fever", "39", "40", "41",
  "cannot walk", "severe chest", "cardiac", "overdose", "poisoning",
];

const MODERATE_KEYWORDS = [
  "fever", "persistent pain", "infection", "swelling", "nausea",
  "vomiting", "dizziness", "moderate pain", "rash", "dehydration",
  "abdominal pain", "kidney", "urinary", "migraine", "back pain",
  "joint pain", "sprain", "bleeding", "wound", "cut", "bruise",
  "ear pain", "eye pain", "stomach pain", "cough", "throat", "breathing",
  "temperature", "chills", "weakness", "numbness", "palpitations",
];

const LOW_KEYWORDS = [
  "mild", "cold", "runny nose", "headache", "fatigue", "tired",
  "minor", "slight", "check-up", "prescription", "refill", "routine",
  "follow-up", "skin irritation", "insomnia", "anxiety", "stress",
  "sore throat", "sneezing", "allergy", "vitamin", "general checkup",
];

const DEPARTMENT_WEIGHTS: Record<string, number> = {
  Emergency: 5,
  Cardiology: 4,
  Neurology: 4,
  Surgery: 4,
  Orthopedics: 3,
  Gastroenterology: 3,
  Pulmonology: 3,
  Pediatrics: 2,
  Gynecology: 2,
  Dermatology: 1,
  "General Medicine": 1,
  Ophthalmology: 1,
  ENT: 1,
};

// Pure AI assessment — no user-provided severity needed
export function assessSeverity(
  symptoms: string,
  department: string
): AssessmentResult {
  const reasoning: string[] = [];
  let score = 0;
  const lower = symptoms.toLowerCase();

  // 1. Symptom keyword analysis (max 18 pts)
  const highMatches = HIGH_KEYWORDS.filter((kw) => lower.includes(kw));
  const moderateMatches = MODERATE_KEYWORDS.filter((kw) => lower.includes(kw));
  const lowMatches = LOW_KEYWORDS.filter((kw) => lower.includes(kw));

  let symptomScore = 0;
  if (highMatches.length > 0) {
    symptomScore = Math.min(18, 8 + highMatches.length * 3);
    reasoning.push(
      `Critical symptom indicators detected (${highMatches.slice(0, 3).join(", ")}): +${symptomScore} pts`
    );
  } else if (moderateMatches.length > 0) {
    symptomScore = Math.min(12, 4 + moderateMatches.length * 2);
    reasoning.push(
      `Moderate symptom indicators found (${moderateMatches.slice(0, 3).join(", ")}): +${symptomScore} pts`
    );
  } else if (lowMatches.length > 0) {
    symptomScore = Math.min(5, lowMatches.length);
    reasoning.push(
      `Mild symptom indicators detected (${lowMatches.slice(0, 3).join(", ")}): +${symptomScore} pts`
    );
  } else if (symptoms.trim().length > 20) {
    symptomScore = 3;
    reasoning.push("Symptoms provided but no specific keywords matched — assigned baseline score: +3 pts");
  }
  score += symptomScore;

  // 2. Symptom length/detail bonus (max 6 pts)
  const wordCount = symptoms.trim().split(/\s+/).length;
  const detailScore = wordCount >= 20 ? 6 : wordCount >= 10 ? 4 : wordCount >= 5 ? 2 : 0;
  if (detailScore > 0) {
    score += detailScore;
    reasoning.push(`Symptom detail level (${wordCount} words): +${detailScore} pts`);
  }

  // 3. Department urgency weight (max 6 pts)
  const deptWeight = DEPARTMENT_WEIGHTS[department] ?? 1;
  const deptScore = Math.min(6, deptWeight);
  score += deptScore;
  reasoning.push(`Department urgency — ${department}: +${deptScore} pts`);

  // Clamp to 30
  score = Math.min(30, Math.max(1, score));

  // Determine severity from score
  let severity: SeverityLevel;
  if (score >= 18) severity = "High";
  else if (score >= 8) severity = "Moderate";
  else severity = "Low";

  // Confidence: higher when we have strong keyword matches
  let confidence: number;
  if (highMatches.length >= 2) confidence = 94;
  else if (highMatches.length === 1) confidence = 87;
  else if (moderateMatches.length >= 3) confidence = 82;
  else if (moderateMatches.length >= 1) confidence = 74;
  else confidence = 65;

  // Estimated wait by severity
  const baseWait = { High: 10, Moderate: 25, Low: 45 };
  const estimatedWait = baseWait[severity];

  // Priority (1 = highest urgency)
  const priority = { High: 1, Moderate: 2, Low: 3 }[severity];

  return { severity, score, confidence, reasoning, estimatedWait, priority };
}
