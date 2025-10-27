import React, { useState, useCallback, useEffect } from 'react';
import { analyzeOffline } from './services/offlineAnalysisService';
import type { OfflineAnalysisResult } from './types';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';
import ResultDisplay from './components/ResultDisplay';
import ExamplePrompts from './components/ExamplePrompts';
import ThemeToggle from './components/ThemeToggle';
import LanguageSelector from './components/LanguageSelector';
import { translations, Language } from './utils/translations';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<OfflineAnalysisResult | null>(null);
  
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [language, setLanguage] = useState<Language>('en');

  const t = translations[language];

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim() === '') {
      setError(t.errorTitle + " Input cannot be empty.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    // Simulate async operation for better UX, even though the analysis is sync
    setTimeout(() => {
        try {
            const result = analyzeOffline(inputText, language);
            setAnalysisResult(result);
        } catch (err) {
            if (err instanceof Error) {
                setError(t.errorTitle + " " + err.message);
            } else {
                setError(t.errorTitle + " An unexpected error occurred.");
            }
        } finally {
            setIsLoading(false);
        }
    }, 500); // 500ms delay to show the loading spinner

  }, [inputText, language, t]);

  const handleReset = () => {
    setInputText('');
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
  };
  
  const handleExampleClick = (text: string) => {
    setInputText(text);
  };

  const isSubmitDisabled = isLoading || inputText.trim() === '';

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <LanguageSelector language={language} setLanguage={setLanguage} />
      
      <Header t={t} />
      
      <main className="w-full max-w-3xl flex-grow mt-8">
        {!analysisResult && !isLoading && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <textarea
              rows={8}
              className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm placeholder-gray-500 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition p-4 text-lg"
              placeholder={t.textareaPlaceholder}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isLoading}
              aria-label="Article input"
            />
            
            {error && <p className="text-red-500 dark:text-red-400 text-center">{error}</p>}
            
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitDisabled}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-900 focus:ring-cyan-500 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? t.analyzingButton : t.checkButton}
              </button>
            </div>
            <ExamplePrompts onExampleClick={handleExampleClick} t={t} />
          </form>
        )}

        {isLoading && <LoadingSpinner t={t} />}

        {analysisResult && (
          <div className="mt-8 flex flex-col items-center space-y-8">
            <ResultDisplay result={analysisResult} t={t} />
            <button
              onClick={handleReset}
              className="py-3 px-8 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-gray-500 transition-colors"
            >
              {t.checkAnother}
            </button>
          </div>
        )}
      </main>
      
      <footer className="text-center py-6 mt-8 text-gray-500 dark:text-gray-400 text-sm">
        <p>{t.footerText}</p>
      </footer>
    </div>
  );
};

export default App;
