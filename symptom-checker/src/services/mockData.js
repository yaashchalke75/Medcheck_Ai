export const SYMPTOMS_LIST = [
  { id: "s_13", name: "Abdominal pain" },
  { id: "s_8", name: "Nausea" },
  { id: "s_1782", name: "Fever" },
  { id: "s_21", name: "Headache" },
  { id: "s_98", name: "Fatigue" },
  { id: "s_156", name: "Cough" },
  { id: "s_230", name: "Shortness of breath" },
  { id: "s_305", name: "Chest pain" },
  { id: "s_102", name: "Sore throat" },
  { id: "s_50", name: "Runny nose" },
  { id: "s_88", name: "Body aches" },
  { id: "s_200", name: "Dizziness" },
  { id: "s_140", name: "Vomiting" },
  { id: "s_180", name: "Diarrhea" },
  { id: "s_220", name: "Back pain" },
  { id: "s_75", name: "Joint pain" },
  { id: "s_190", name: "Skin rash" },
  { id: "s_310", name: "Loss of appetite" },
  { id: "s_330", name: "Chills" },
  { id: "s_410", name: "Night sweats" },
  { id: "s_500", name: "Swollen lymph nodes" },
  { id: "s_520", name: "Blurred vision" },
  { id: "s_600", name: "Ear pain" },
  { id: "s_620", name: "Difficulty swallowing" },
  { id: "s_700", name: "Muscle weakness" },
  { id: "s_720", name: "Numbness or tingling" },
  { id: "s_800", name: "Palpitations" },
  { id: "s_820", name: "Frequent urination" },
  { id: "s_900", name: "Insomnia" },
  { id: "s_920", name: "Anxiety" },
];

const CONDITIONS_DB = {
  fever_cough_fatigue: {
    conditions: [
      { id: "c_flu", name: "Influenza (Flu)", probability: 0.82, common_name: "Flu" },
      { id: "c_covid", name: "COVID-19", probability: 0.71, common_name: "COVID-19" },
      { id: "c_cold", name: "Common Cold", probability: 0.55, common_name: "Common cold" },
      { id: "c_pneu", name: "Pneumonia", probability: 0.28, common_name: "Pneumonia" },
    ],
  },
  headache_dizziness: {
    conditions: [
      { id: "c_migraine", name: "Migraine", probability: 0.78, common_name: "Migraine" },
      { id: "c_tension", name: "Tension Headache", probability: 0.65, common_name: "Tension headache" },
      { id: "c_hyper", name: "Hypertension", probability: 0.35, common_name: "High blood pressure" },
      { id: "c_anemia", name: "Anemia", probability: 0.22, common_name: "Anemia" },
    ],
  },
  abdominal_nausea_vomiting: {
    conditions: [
      { id: "c_gastro", name: "Gastroenteritis", probability: 0.80, common_name: "Stomach flu" },
      { id: "c_food", name: "Food Poisoning", probability: 0.68, common_name: "Food poisoning" },
      { id: "c_ibs", name: "Irritable Bowel Syndrome", probability: 0.45, common_name: "IBS" },
      { id: "c_appen", name: "Appendicitis", probability: 0.15, common_name: "Appendicitis" },
    ],
  },
  chest_breath: {
    conditions: [
      { id: "c_asthma", name: "Asthma", probability: 0.72, common_name: "Asthma" },
      { id: "c_angina", name: "Angina", probability: 0.48, common_name: "Angina" },
      { id: "c_cardiac", name: "Cardiac Arrhythmia", probability: 0.30, common_name: "Heart rhythm disorder" },
      { id: "c_anxiety_d", name: "Anxiety Disorder", probability: 0.55, common_name: "Panic attack" },
    ],
  },
  general: {
    conditions: [
      { id: "c_viral", name: "Viral Infection", probability: 0.75, common_name: "Viral illness" },
      { id: "c_bacterial", name: "Bacterial Infection", probability: 0.50, common_name: "Bacterial illness" },
      { id: "c_stress", name: "Stress-Related Syndrome", probability: 0.40, common_name: "Stress" },
      { id: "c_allergy", name: "Allergic Reaction", probability: 0.30, common_name: "Allergy" },
    ],
  },
};

function getRiskLevel(probability) {
  if (probability >= 0.7) return "High";
  if (probability >= 0.4) return "Medium";
  return "Low";
}

export function analyzeSymptoms(symptomIds) {
  const names = symptomIds.map((id) => {
    const s = SYMPTOMS_LIST.find((x) => x.id === id);
    return s ? s.name.toLowerCase() : "";
  });

  let key = "general";
  if (names.some((n) => n.includes("fever") || n.includes("cough") || n.includes("fatigue"))) {
    key = "fever_cough_fatigue";
  } else if (names.some((n) => n.includes("headache") || n.includes("dizziness"))) {
    key = "headache_dizziness";
  } else if (names.some((n) => n.includes("abdominal") || n.includes("nausea") || n.includes("vomiting"))) {
    key = "abdominal_nausea_vomiting";
  } else if (names.some((n) => n.includes("chest") || n.includes("breath"))) {
    key = "chest_breath";
  }

  const base = CONDITIONS_DB[key].conditions;
  return base.map((c) => ({
    ...c,
    probability: Math.min(0.99, c.probability + (Math.random() * 0.1 - 0.05)),
    risk_level: getRiskLevel(c.probability),
  }));
}
