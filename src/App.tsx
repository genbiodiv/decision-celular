import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dna, 
  Target, 
  AlertTriangle, 
  ArrowRight, 
  Play, 
  RotateCcw, 
  Info,
  ShieldCheck,
  Zap,
  TrendingUp,
  Languages
} from 'lucide-react';
import { 
  GameState, 
  CHALLENGES, 
  Challenge, 
  Choice, 
  MetricImpact,
  Language,
  UI_TEXT
} from './constants';

// --- Types ---
interface Scores {
  survival: number;
  cooperation: number;
  cancer: number;
}

interface GameRecord {
  challengeId: string;
  choiceId: string;
  decisionText: string;
  uniFeedback: string;
  multiFeedback: string;
}

// --- Animation Components ---

const CellPopulation = ({ 
  type, 
  survival, 
  cancer, 
  cooperation 
}: { 
  type: 'uni' | 'multi'; 
  survival: number; 
  cancer: number; 
  cooperation: number;
}) => {
  const isMulti = type === 'multi';
  const cellCount = isMulti ? 36 : 15;
  const cells = Array.from({ length: cellCount });

  // Thresholds
  const isCritical = survival < 20;
  const isExtremeCancer = cancer > 70;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 z-0">
      {isMulti ? (
        <div className="grid grid-cols-6 grid-rows-6 gap-2 p-8 h-full w-full">
          {cells.map((_, i) => {
            const isCancerous = i < (cancer / 100) * cellCount;
            const threshold = (survival / 100) * cellCount;
            const isDead = i > threshold && !isCancerous;
            
            // Dynamic styling based on state
            let bgColor = isDead ? '#94a3b8' : isCancerous ? '#f43f5e' : '#6366f1';
            let borderRadius = isDead ? '20%' : isCancerous ? '30%' : '50%';
            let scale = isDead ? 0.4 : isCancerous ? [1, 1.25, 1] : 1;

            if (isCritical && !isDead && !isCancerous) {
              bgColor = ['#6366f1', '#fbbf24', '#6366f1'] as any; // Flashing stress
            }

            if (isExtremeCancer && isCancerous) {
              bgColor = '#be123c'; // Darker, angrier red
              borderRadius = '10% 40% 20% 50%'; // Deformed shape
              scale = [1, 1.4, 0.9, 1.1] as any; // Extreme pulsing
            }

            return (
              <motion.div
                key={i}
                initial={{ scale: 1, opacity: 1 }}
                animate={{ 
                  scale: scale,
                  opacity: isDead ? 0.2 : 1,
                  backgroundColor: bgColor,
                  borderRadius: borderRadius,
                  x: isExtremeCancer && isCancerous ? (Math.random() - 0.5) * 30 : isCancerous ? (Math.random() - 0.5) * 15 : (isCritical ? (Math.random() - 0.5) * 10 : 0),
                  y: isExtremeCancer && isCancerous ? (Math.random() - 0.5) * 30 : isCancerous ? (Math.random() - 0.5) * 15 : (isCritical ? (Math.random() - 0.5) * 10 : 0),
                }}
                transition={{ 
                  duration: isExtremeCancer && isCancerous ? 0.5 : isCancerous ? 1.2 : (isDead ? 2 : 3), 
                  repeat: Infinity,
                  ease: "easeInOut" 
                }}
                className="w-full h-full shadow-inner"
              />
            );
          })}
        </div>
      ) : (
        <div className="relative h-full w-full">
          {cells.map((_, i) => {
            const cellSurvivalThreshold = (survival / 100) * cellCount;
            const isDead = i > cellSurvivalThreshold;

            let cellColor = isCritical ? '#fbbf24' : '#10b981'; // Stress yellow or healthy green

            return (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() * 400, 
                  y: Math.random() * 600,
                  scale: 0.5 + Math.random(),
                  opacity: 1
                }}
                animate={{ 
                  x: isDead ? undefined : [null, Math.random() * 400, Math.random() * 400],
                  y: isDead ? undefined : [null, Math.random() * 600, Math.random() * 600],
                  rotate: isDead ? 0 : [0, 360],
                  scale: isDead ? [1, 2, 0] : undefined,
                  opacity: isDead ? [1, 1, 0] : 1,
                  backgroundColor: isDead ? '#f43f5e' : (isCritical ? ['#fbbf24', '#f59e0b', '#fbbf24'] : cellColor) as any,
                }}
                transition={{ 
                  duration: isDead ? 0.8 : Math.max(2, 15 - (survival / 10)), 
                  repeat: isDead ? 0 : Infinity,
                  ease: isDead ? "easeOut" : "linear"
                }}
                className="absolute w-8 h-8 rounded-full shadow-lg"
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

const MetricBar = ({ 
  label, 
  value, 
  max = 100, 
  colorClass, 
  icon: Icon,
  description
}: { 
  label: string; 
  value: number; 
  max?: number; 
  colorClass: string;
  icon: any;
  description: string;
}) => {
  const percentage = Math.min(Math.max(value, 0), max);
  
  return (
    <div className="mb-6 group relative z-10">
      <div className="flex items-center justify-between mb-1.5 px-1">
        <div className="flex items-center gap-2">
          <Icon className={`w-4 h-4 ${colorClass.replace('bg-', 'text-')}`} />
          <span className="text-sm font-semibold tracking-tight text-slate-700 uppercase">{label}</span>
        </div>
        <span className="text-xs font-mono font-bold text-slate-500">{Math.round(percentage)}%</span>
      </div>
      <div className="h-2.5 w-full bg-slate-100/50 rounded-full overflow-hidden border border-slate-200">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          className={`h-full ${colorClass} rounded-full shadow-sm`}
        />
      </div>
      <p className="mt-1 text-[10px] text-slate-400 italic opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {description}
      </p>
    </div>
  );
};

const ContextPanel = ({ 
  title, 
  type,
  scores, 
  feedback,
  langCode
}: { 
  title: string; 
  type: 'unicellular' | 'multicellular';
  scores: Scores;
  feedback: string | null;
  langCode: Language;
}) => {
  const isUni = type === 'unicellular';
  const t = UI_TEXT[langCode];
  
  return (
    <div className={`flex-1 min-h-[400px] flex flex-col p-6 lg:p-8 transition-colors duration-500 relative ${
      isUni 
        ? 'bg-emerald-50/30 border-r border-slate-200' 
        : 'bg-indigo-50/30'
    }`}>
      {/* Background Animation */}
      <CellPopulation 
        type={isUni ? 'uni' : 'multi'} 
        survival={scores.survival} 
        cancer={scores.cancer} 
        cooperation={scores.cooperation} 
      />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <div className={`p-2 rounded-xl shadow-sm ${isUni ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white'}`}>
            {isUni ? <Zap className="w-5 h-5" /> : <Target className="w-5 h-5" />}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">{title}</h2>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">
              {isUni ? t.independent : t.social}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <MetricBar 
            label={t.survival} 
            value={scores.survival} 
            colorClass={isUni ? 'bg-emerald-500' : 'bg-indigo-500'}
            icon={TrendingUp}
            description={t.survival_desc}
          />
          <MetricBar 
            label={t.cooperation} 
            value={scores.cooperation} 
            colorClass="bg-amber-500"
            icon={ShieldCheck}
            description={t.coop_desc}
          />
          <MetricBar 
            label={t.cancer} 
            value={scores.cancer} 
            colorClass="bg-rose-500"
            icon={AlertTriangle}
            description={isUni ? t.cancer_desc_uni : t.cancer_desc_multi}
          />
        </div>
      </div>

      <div className="mt-auto pt-8 relative z-10">
        <AnimatePresence mode="wait">
          {feedback ? (
            <motion.div 
              key={feedback}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`p-4 rounded-2xl border ${
                isUni 
                  ? 'bg-white/90 border-emerald-100 text-emerald-900 shadow-emerald-500/10' 
                  : 'bg-white/90 border-indigo-100 text-indigo-900 shadow-indigo-500/10'
              } shadow-lg backdrop-blur-sm`}
            >
              <div className="flex items-start gap-3">
                <Info className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isUni ? 'text-emerald-500' : 'text-indigo-500'}`} />
                <p className="text-sm leading-relaxed font-normal">{feedback}</p>
              </div>
            </motion.div>
          ) : (
            <div className="h-20 flex items-center justify-center text-slate-300 italic text-sm">
              {t.waiting}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.INTRO);
  const [lang, setLang] = useState<Language>('es');
  const [currentRound, setCurrentRound] = useState(0);
  
  const t = UI_TEXT[lang];

  // Game state
  const [uniScores, setUniScores] = useState<Scores>({ survival: 50, cooperation: 10, cancer: 0 });
  const [multiScores, setMultiScores] = useState<Scores>({ survival: 50, cooperation: 50, cancer: 5 });
  const [feedback, setFeedback] = useState<{ uni: string | null; multi: string | null }>({ uni: null, multi: null });
  const [records, setRecords] = useState<GameRecord[]>([]);
  const [isDecisionResolved, setIsDecisionResolved] = useState(false);

  const currentChallenge = CHALLENGES[currentRound];

  const shuffledChoices = useMemo(() => {
    if (!currentChallenge) return [];
    return [...currentChallenge.choices].sort(() => Math.random() - 0.5);
  }, [currentChallenge]);

  const handleStart = () => setGameState(GameState.HOW_TO_PLAY);
  const handleProceedToGame = () => setGameState(GameState.GAME);

  const toggleLanguage = () => setLang(prev => prev === 'en' ? 'es' : 'en');

  const handleChoice = (choice: Choice) => {
    if (isDecisionResolved) return;

    // Mark as resolved to prevent double-clicks
    setIsDecisionResolved(true);

    // Update Scores
    const applyImpact = (prev: Scores, impact: MetricImpact) => ({
      survival: Math.min(100, Math.max(0, prev.survival + impact.survival)),
      cooperation: Math.min(100, Math.max(0, prev.cooperation + impact.cooperation)),
      cancer: Math.min(100, Math.max(0, prev.cancer + impact.cancer)),
    });

    setUniScores(prev => applyImpact(prev, choice.unicellular));
    setMultiScores(prev => applyImpact(prev, choice.multicellular));
    
    setFeedback({
      uni: choice.unicellular.feedback[lang],
      multi: choice.multicellular.feedback[lang]
    });

    setRecords(prev => [
      ...prev,
      {
        challengeId: currentChallenge.id,
        choiceId: choice.id,
        decisionText: choice.text[lang],
        uniFeedback: choice.unicellular.feedback[lang],
        multiFeedback: choice.multicellular.feedback[lang]
      }
    ]);

    // Automatically advance after a short delay to allow viewing impact
    setTimeout(() => {
      nextRound();
    }, 1500);
  };

  const nextRound = () => {
    setCurrentRound(prev => {
      const next = prev + 1;
      if (next < CHALLENGES.length) {
        setFeedback({ uni: null, multi: null });
        setIsDecisionResolved(false);
        return next;
      } else {
        setGameState(GameState.RESULTS);
        return prev;
      }
    });
  };

  const resetGame = () => {
    setGameState(GameState.INTRO);
    setCurrentRound(0);
    setUniScores({ survival: 50, cooperation: 10, cancer: 0 });
    setMultiScores({ survival: 50, cooperation: 50, cancer: 5 });
    setFeedback({ uni: null, multi: null });
    setRecords([]);
    setIsDecisionResolved(false);
  };

  // --- Renderers ---

  const LangToggle = () => (
    <button 
      onClick={toggleLanguage}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 px-3 py-2 bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-slate-200 text-slate-600 hover:text-indigo-600 transition-all font-bold text-xs"
    >
      <Languages className="w-4 h-4" />
      {lang.toUpperCase()}
    </button>
  );

  if (gameState === GameState.INTRO) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <LangToggle />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl w-full text-center"
        >
          <div className="inline-flex items-center justify-center p-4 bg-indigo-600 rounded-3xl shadow-xl shadow-indigo-200 mb-8 overflow-hidden relative group">
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
               className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,white_10%,transparent_10%)] bg-[length:20px_20px]"
            />
            <Dna className="w-12 h-12 text-white relative z-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter">
            {t.title}
          </h1>
          <p className="text-xl font-bold text-indigo-600 mb-6 uppercase tracking-[0.2em]">
            {t.subtitle}
          </p>
          <p className="text-slate-600 mb-10 text-lg leading-relaxed max-w-md mx-auto">
            {t.description}
          </p>
          <button 
            id="start-game-btn"
            onClick={handleStart}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-full font-bold text-lg hover:bg-indigo-600 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-slate-200"
          >
            {t.start}
            <div className="p-1 px-1.5 bg-white/20 rounded-full group-hover:bg-white/40 transition-colors">
              <ArrowRight className="w-5 h-5" />
            </div>
          </button>
        </motion.div>
      </div>
    );
  }

  if (gameState === GameState.HOW_TO_PLAY) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <LangToggle />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full bg-white rounded-[32px] p-8 md:p-12 shadow-2xl border border-slate-100"
        >
          <h2 className="text-3xl font-black text-slate-900 mb-6">{t.howToPlay}</h2>
          
          <div className="space-y-8 mb-10">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-slate-600 leading-relaxed font-medium">
                {t.step1}
              </p>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-slate-600 leading-relaxed font-medium">
                {t.step2}
              </p>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-slate-600 leading-relaxed font-medium">
                {t.step3}
              </p>
            </div>
          </div>

          <button 
            id="proceed-game-btn"
            onClick={handleProceedToGame}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-colors shadow-lg"
          >
            {t.proceed}
          </button>
        </motion.div>
      </div>
    );
  }

  if (gameState === GameState.GAME) {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
        <LangToggle />
        {/* Progress Bar Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="p-1.5 bg-indigo-600 rounded-lg">
                  <Dna className="w-5 h-5 text-white" />
                </div>
                <span className="font-black text-slate-900 text-lg sm:block hidden">{t.title}</span>
              </div>
              
              <div className="flex-1 max-w-xs mx-8">
                <div className="flex justify-between text-[10px] uppercase tracking-tighter text-slate-400 font-bold mb-1">
                  <span>{t.challenge} {currentRound + 1} / {CHALLENGES.length}</span>
                  <span>{Math.round(((currentRound + 1) / CHALLENGES.length) * 100)}% {t.complete}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                   <motion.div 
                    animate={{ width: `${((currentRound + 1) / CHALLENGES.length) * 100}%` }}
                    className="h-full bg-indigo-600 rounded-full"
                   />
                </div>
              </div>

              <button 
                onClick={resetGame}
                className="text-slate-400 hover:text-rose-500 transition-colors"
                title="Reset Game"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

            {/* Integrated Decision Area */}
            <div className="bg-slate-50 rounded-2xl p-4 md:p-6 border border-slate-200 shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={currentChallenge.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="flex-1 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                        <h3 className="text-lg font-black text-slate-900 leading-tight uppercase tracking-tight">
                          {currentChallenge.title[lang]}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto md:mx-0">
                        {currentChallenge.description[lang]}
                      </p>
                    </div>
                    
                    <div className="flex flex-wrap justify-center md:justify-end gap-2 shrink-0">
                      {shuffledChoices.map((choice) => (
                        <button
                          key={choice.id}
                          disabled={isDecisionResolved}
                          onClick={() => handleChoice(choice)}
                          className={`group relative py-2.5 px-5 rounded-full border transition-all duration-200 flex items-center gap-3 text-xs font-bold ${
                            isDecisionResolved 
                              ? 'bg-white border-slate-100 text-slate-300 pointer-events-none' 
                              : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 hover:shadow-lg'
                          }`}
                        >
                          {choice.text[lang]}
                          {!isDecisionResolved && <ArrowRight className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-all" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Main Split View */}
        <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
          <ContextPanel 
            title={t.unicellular}
            type="unicellular"
            scores={uniScores}
            feedback={feedback.uni}
            langCode={lang}
          />
          
          <ContextPanel 
            title={t.multicellular}
            type="multicellular"
            scores={multiScores}
            feedback={feedback.multi}
            langCode={lang}
          />
        </main>
      </div>
    );
  }

  if (gameState === GameState.RESULTS) {
    const totalCancer = multiScores.cancer;
    const totalCoop = multiScores.cooperation;
    
    let interpretation = t.interpretation_stable;
    if (totalCancer > 40) {
      interpretation = t.interpretation_cancer;
    } else if (totalCoop > 70) {
      interpretation = t.interpretation_coop;
    }

    return (
      <div className="min-h-screen bg-slate-50 p-6 md:p-12 overflow-y-auto">
        <LangToggle />
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-black uppercase tracking-widest mb-4">
              {t.complete}
            </div>
            <h2 className="text-5xl font-black text-slate-900 tracking-tight">{t.final_analysis}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
             <div className="bg-white p-8 rounded-[32px] border border-emerald-100 shadow-xl">
               <div className="flex items-center gap-3 mb-6">
                 <Zap className="w-6 h-6 text-emerald-500" />
                 <h3 className="text-2xl font-black text-slate-800">{t.uni_trajectory}</h3>
               </div>
               <div className="space-y-6">
                 <MetricBar label={t.survival} value={uniScores.survival} colorClass="bg-emerald-500" icon={TrendingUp} description="" />
                 <MetricBar label={t.cooperation} value={uniScores.cooperation} colorClass="bg-amber-500" icon={ShieldCheck} description="" />
                 <MetricBar label={t.cancer} value={uniScores.cancer} colorClass="bg-rose-500" icon={AlertTriangle} description="" />
                 <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-900 text-sm italic font-medium">
                   {t.uni_footer}
                 </div>
               </div>
             </div>

             <div className="bg-white p-8 rounded-[32px] border border-indigo-100 shadow-xl">
               <div className="flex items-center gap-3 mb-6">
                 <Target className="w-6 h-6 text-indigo-600" />
                 <h3 className="text-2xl font-black text-slate-800">{t.multi_status}</h3>
               </div>
               <div className="space-y-6">
                 <MetricBar label={t.survival} value={multiScores.survival} colorClass="bg-indigo-500" icon={TrendingUp} description="" />
                 <MetricBar label={t.cooperation} value={multiScores.cooperation} colorClass="bg-amber-500" icon={ShieldCheck} description="" />
                 <MetricBar label={t.cancer} value={multiScores.cancer} colorClass="bg-rose-500" icon={AlertTriangle} description="" />
                 <div className={`p-4 rounded-2xl text-sm italic font-medium ${totalCancer > 40 ? 'bg-rose-50 text-rose-900 border border-rose-100' : 'bg-indigo-50 text-indigo-900 border border-indigo-100'}`}>
                   {interpretation}
                 </div>
               </div>
             </div>
          </div>

          <div className="bg-slate-900 text-white rounded-[40px] p-8 md:p-12 mb-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -mr-32 -mt-32" />
            <div className="relative z-10">
              <h3 className="text-3xl font-black mb-6 tracking-tight">{t.core_lesson}</h3>
              <p className="text-xl text-slate-300 leading-relaxed font-medium mb-8">
                {t.lesson_text}
              </p>
              <button 
                id="play-again-btn"
                onClick={resetGame}
                className="flex items-center gap-3 px-8 py-4 bg-white text-slate-900 rounded-full font-black text-lg hover:bg-indigo-50 transition-colors shadow-lg"
              >
                {t.play_again}
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="mb-12">
            <h4 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-widest text-center">{t.explore_more}</h4>
            <div className="flex flex-wrap justify-center gap-3">
              {t.wiki_links.map((link: { label: string, url: string }, idx: number) => (
                <a 
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-white border border-slate-200 rounded-full text-sm font-bold text-slate-700 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm flex items-center gap-2 group"
                >
                  {link.label}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
             <h4 className="text-xl font-black text-slate-900 mb-6 uppercase tracking-widest text-center">{t.review}</h4>
             {records.map((record, i) => (
               <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                 <div className="flex items-start justify-between mb-4">
                   <div>
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.challenge} {i+1}</span>
                     <h5 className="font-bold text-slate-900">{record.decisionText}</h5>
                   </div>
                 </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                     <p className="text-[10px] uppercase font-black text-emerald-600 mb-1">{t.uni_result}</p>
                     <p className="text-xs text-emerald-900 leading-tight">{record.uniFeedback}</p>
                   </div>
                   <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                     <p className="text-[10px] uppercase font-black text-indigo-600 mb-1">{t.multi_result}</p>
                     <p className="text-xs text-indigo-900 leading-tight">{record.multiFeedback}</p>
                   </div>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
