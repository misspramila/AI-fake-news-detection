export type Classification = 'Real' | 'Fake';

export type ReasonKey = 'REAL_EVIDENCE_BASED' | 'FAKE_SENSATIONAL_LANGUAGE' | 'NEUTRAL_KEYWORDS';

export interface OfflineAnalysisResult {
  classification: Classification;
  confidence: number;
  reasonKey: ReasonKey;
}

// FIX: Add missing types for Gemini service analysis response.
export interface AnalysisResult {
  classification: 'Likely Real' | 'Likely Fake' | 'Uncertain';
  confidence: number;
  reasoning: string;
  topic: string;
  keywords: string[];
  sentiment: 'Positive' | 'Negative' | 'Neutral';
  bias: 'Left-Leaning' | 'Right-Leaning' | 'Center' | 'Not Applicable';
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface FullAnalysisResponse {
  analysis: AnalysisResult;
  sources: GroundingSource[];
}
