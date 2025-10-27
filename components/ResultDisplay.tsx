import React from 'react';
import type { OfflineAnalysisResult, ReasonKey } from '../types';
import { translations } from '../utils/translations';
import { CheckCircleIcon, XCircleIcon, BrainCircuitIcon } from './Icons';

interface ResultDisplayProps {
  result: OfflineAnalysisResult;
  t: typeof translations.en;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, t }) => {
  const { classification, confidence, reasonKey } = result;

  const getClassificationUI = () => {
    switch (classification) {
      case 'Real':
        return {
          Icon: CheckCircleIcon,
          color: 'text-green-400',
          bgColor: 'bg-green-500/10',
          text: t.resultReal,
        };
      case 'Fake':
      default:
        return {
          Icon: XCircleIcon,
          color: 'text-red-400',
          bgColor: 'bg-red-500/10',
          text: t.resultFake,
        };
    }
  };

  const { Icon, color, bgColor, text } = getClassificationUI();

  const reasonKeyMapping: Record<ReasonKey, keyof typeof t> = {
    'REAL_EVIDENCE_BASED': 'reasonReal',
    'FAKE_SENSATIONAL_LANGUAGE': 'reasonFake',
    'NEUTRAL_KEYWORDS': 'reasonNeutral',
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 animate-fade-in text-center">
      <div className={`p-8 rounded-xl border ${bgColor.replace('bg-', 'border-')} flex flex-col items-center gap-4`}>
        <Icon className={`w-20 h-20 ${color}`} />
        <div>
          <p className={`text-4xl font-bold ${color}`}>{text}</p>
          <p className="text-gray-400 mt-2">{t.confidence}: {confidence}%</p>
        </div>
      </div>
      
      <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 flex items-start gap-4 text-left">
          <BrainCircuitIcon className="w-8 h-8 text-cyan-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-200">{t.analysisBasisTitle}</h3>
            <p className="text-sm text-gray-400">{t[reasonKeyMapping[reasonKey]]}</p>
          </div>
      </div>

      <div className="bg-yellow-900/50 p-4 rounded-lg border border-yellow-700/80">
          <p className="text-sm text-yellow-300">{t.disclaimer}</p>
      </div>
    </div>
  );
};

export default ResultDisplay;
