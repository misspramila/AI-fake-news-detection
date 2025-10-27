import { Language } from '../utils/translations';
import { OfflineAnalysisResult, ReasonKey } from '../types';

// Stopwords for each language
const stopwords: Record<Language, Set<string>> = {
  en: new Set(['i', 'me', 'my', 'myself', 'we', 'our', 'ours', 'ourselves', 'you', 'your', 'yours', 'yourself', 'yourselves', 'he', 'him', 'his', 'himself', 'she', 'her', 'hers', 'herself', 'it', 'its', 'itself', 'they', 'them', 'their', 'theirs', 'themselves', 'what', 'which', 'who', 'whom', 'this', 'that', 'these', 'those', 'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'having', 'do', 'does', 'did', 'doing', 'a', 'an', 'the', 'and', 'but', 'if', 'or', 'because', 'as', 'until', 'while', 'of', 'at', 'by', 'for', 'with', 'about', 'against', 'between', 'into', 'through', 'during', 'before', 'after', 'above', 'below', 'to', 'from', 'up', 'down', 'in', 'out', 'on', 'off', 'over', 'under', 'again', 'further', 'then', 'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all', 'any', 'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very', 's', 't', 'can', 'will', 'just', 'don', 'should', 'now']),
  hi: new Set(['मैं', 'मेरा', 'मुझे', 'हम', 'हमारा', 'आप', 'आपका', 'वह', 'उसका', 'वे', 'उनका', 'यह', 'ये', 'क्या', 'कौन', 'कहाँ', 'कब', 'क्यों', 'कैसे', 'है', 'हैं', 'था', 'थे', 'थी', 'हूँ', 'होगा', 'होगी', 'होंगे', 'एक', 'और', 'लेकिन', 'या', 'क्योंकि', 'जैसा', 'तक', 'जब', 'की', 'पर', 'के', 'लिए', 'से', 'में', 'पर', 'ऊपर', 'नीचे', 'फिर', 'यहाँ', 'वहाँ', 'सभी', 'कोई', 'कुछ', 'नहीं', 'भी', 'तो', 'बहुत', 'सकता', 'चाहिए']),
  mr: new Set(['मी', 'माझे', 'मला', 'आम्ही', 'आमचे', 'तुम्ही', 'तुमचे', 'तो', 'त्याचे', 'ती', 'तिचे', 'ते', 'त्यांचे', 'हे', 'ही', 'काय', 'कोण', 'कुठे', 'कधी', 'का', 'कसे', 'आहे', 'आहेत', 'होता', 'होते', 'होती', 'असेल', 'असतील', 'एक', 'आणि', 'पण', 'किंवा', 'कारण', 'जेव्हा', 'पर्यंत', 'येथे', 'तिथे', 'सर्व', 'काही', 'नाही', 'सुद्धा', 'खूप', 'पाहिजे', 'शकतो']),
};

// Weighted keywords to better simulate a trained classifier model.
// Higher weights have a stronger impact on the final score.
const keywords: Record<Language, { fake: Record<string, number>, real: Record<string, number> }> = {
  en: {
    fake: { 'conspiracy': 3, 'hoax': 3, 'exposed': 2, 'shocking': 2, 'secret': 2, 'unbelievable': 2, 'cover-up': 2, 'sensational': 1, 'outrage': 1, 'lie': 1, 'deception': 1, 'clickbait': 1 },
    real: { 'report': 3, 'study': 3, 'official': 3, 'government': 2, 'research': 2, 'analysis': 2, 'expert': 2, 'confirmed': 2, 'statement': 1, 'announced': 1, 'published': 1, 'findings': 1, 'data': 1 },
  },
  hi: {
    fake: { 'साजिश': 3, 'धोखा': 3, 'खुलासा': 2, 'चौंकाने': 2, 'गुप्त': 2, 'अविश्वसनीय': 2, 'पर्दाफाश': 2, 'सनसनीखेज': 1, 'झूठ': 1, 'धोखाधड़ी': 1, 'क्लिकबेट': 1 },
    real: { 'रिपोर्ट': 3, 'अध्ययन': 3, 'आधिकारिक': 3, 'सरकार': 2, 'अनुसंधान': 2, 'विश्लेषण': 2, 'विशेषज्ञ': 2, 'पुष्टि': 2, 'बयान': 1, 'घोषणा': 1, 'प्रकाशित': 1, 'निष्कर्ष': 1, 'डेटा': 1 },
  },
  mr: {
    fake: { 'कट': 3, 'अफवा': 3, 'उघड': 2, 'धक्कादायक': 2, 'गुप्त': 2, 'अविश्वसनीय': 2, 'खोटे': 1, 'फसवणूक': 1, 'क्लिकबेट': 1 },
    real: { 'अहवाल': 3, 'अभ्यास': 3, 'अधिकृत': 3, 'सरकार': 2, 'संशोधन': 2, 'विश्लेषण': 2, 'तज्ञ': 2, 'पुष्टी': 2, 'विधान': 1, 'घोषणा': 1, 'प्रकाशित': 1, 'निष्कर्ष': 1, 'माहिती': 1 },
  },
};

const preprocessText = (text: string, lang: Language): string[] => {
  const langStopwords = stopwords[lang];
  return text
    .toLowerCase()
    .replace(/[^\p{L}\s]/gu, '') // Remove punctuation, keeping letters
    .split(/\s+/)
    .filter(word => word.length > 1 && !langStopwords.has(word));
};

export const analyzeOffline = (text: string, language: Language): OfflineAnalysisResult => {
  if (!text.trim()) {
    throw new Error("Input text cannot be empty.");
  }

  const tokens = preprocessText(text, language);
  const langKeywords = keywords[language];

  let score = 0;
  let dominantFakeKeywords = 0;
  let dominantRealKeywords = 0;

  for (const token of tokens) {
    if (langKeywords.fake[token]) {
      score -= langKeywords.fake[token];
      dominantFakeKeywords++;
    }
    if (langKeywords.real[token]) {
      score += langKeywords.real[token];
      dominantRealKeywords++;
    }
  }

  const classification = score >= 0 ? 'Real' : 'Fake';
  
  // Use a non-linear function (tanh) for a more realistic confidence score
  // This scales the score to a range between -1 and 1, which we map to 50%-100%
  const confidence = 50 + 50 * Math.abs(Math.tanh(score / 5)); // Division by 5 is a scaling factor

  let reasonKey: ReasonKey;
  if (dominantRealKeywords > dominantFakeKeywords) {
    reasonKey = 'REAL_EVIDENCE_BASED';
  } else if (dominantFakeKeywords > dominantRealKeywords) {
    reasonKey = 'FAKE_SENSATIONAL_LANGUAGE';
  } else {
    reasonKey = 'NEUTRAL_KEYWORDS';
  }

  if (tokens.length < 10 && dominantFakeKeywords + dominantRealKeywords < 2) {
      return { classification: 'Real', confidence: 55, reasonKey: 'NEUTRAL_KEYWORDS' };
  }

  return { 
      classification, 
      confidence: Math.round(confidence),
      reasonKey
  };
};
