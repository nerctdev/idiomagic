import { useReducer, useEffect, useCallback, useMemo } from 'react'
import idioms from './data/idioms.js'

// ── Sound (Web Audio API, tiny) ──────────────────────────────────────────
const audioCtx = typeof AudioContext !== 'undefined' ? new AudioContext() : null
function beep(freq, duration, type = 'sine') {
  if (!audioCtx) return
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc.type = type; osc.frequency.value = freq
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration)
  osc.connect(gain); gain.connect(audioCtx.destination)
  osc.start(); osc.stop(audioCtx.currentTime + duration)
}

// ── Helpers ──────────────────────────────────────────────────────────────
function seededRandom(seed) {
  let s = seed
  return () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
}
function dailySeed() {
  const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate()
}
function shuffle(arr, seed) {
  const rng = seededRandom(seed ?? dailySeed())
  const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

// ── State ────────────────────────────────────────────────────────────────
const TOTAL = idioms.length
function initState(daily) {
  const indices = idioms.map((_, i) => i)
  const order = daily ? shuffle(indices) : shuffle(indices, Date.now())
  return {
    order, current: 0, score: 0, streak: 0, maxStreak: 0,
    answered: [], selected: null, phase: 'playing',
    daily: !!daily, dark: false, sound: true, showShare: false,
  }
}
function reducer(s, a) {
  switch (a.type) {
    case 'ANSWER': {
      if (s.phase !== 'playing') return s
      const correct = a.idx === idioms[s.order[s.current]].correct
      const newScore = s.score + (correct ? 1 : 0)
      const newStreak = correct ? s.streak + 1 : 0
      return {
        ...s, selected: a.idx, phase: 'answered', score: newScore,
        streak: newStreak, maxStreak: Math.max(s.maxStreak, newStreak),
        answered: [...s.answered, correct],
      }
    }
    case 'NEXT': {
      if (s.current >= TOTAL - 1) return { ...s, phase: 'finished' }
      return { ...s, current: s.current + 1, selected: null, phase: 'playing' }
    }
    case 'TOGGLE_DARK': return { ...s, dark: !s.dark }
    case 'TOGGLE_SOUND': return { ...s, sound: !s.sound }
    case 'SHARE': return { ...s, showShare: !s.showShare }
    case 'RESET': return initState(false)
    case 'DAILY': return initState(true)
    default: return s
  }
}

// ── Confetti particles ───────────────────────────────────────────────────
function Confetti({ active }) {
  if (!active) return null
  const colors = ['#f59e0b', '#f97066', '#7c3aed', '#10b981', '#3b82f6', '#ec4899']
  return Array.from({ length: 40 }, (_, i) => (
    <div
      key={i}
      className="confetti-piece"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * -20}%`,
        background: colors[i % colors.length],
        animationDuration: `${1 + Math.random() * 2}s`,
        animationDelay: `${Math.random() * 0.5}s`,
        width: `${6 + Math.random() * 8}px`,
        height: `${6 + Math.random() * 8}px`,
        borderRadius: Math.random() > 0.5 ? '50%' : '2px',
      }}
    />
  ))
}

function App() {
  const [state, dispatch] = useReducer(reducer, false, () => initState(false))
  const { order, current, score, streak, maxStreak, answered, selected, phase, daily, dark, sound, showShare } = state
  const totalAnswered = answered.length; const percentage = totalAnswered ? Math.round((score / totalAnswered) * 100) : 0
  const idiom = idioms[order[current]]
  const isCorrect = selected !== null && selected === idiom.correct
  const shuffledOptions = useMemo(() => shuffle(idiom.options, order[current] * TOTAL + current), [idiom.id, current])

  // ── Dark mode side effect ──────────────────────────────────────────────
  useEffect(() => { document.documentElement.classList.toggle('dark', dark) }, [dark])

  // ── Handlers ───────────────────────────────────────────────────────────
  const handleAnswer = useCallback((idx) => {
    if (phase !== 'playing') return
    const correct = idx === idiom.correct
    if (sound) { correct ? (beep(880, 0.15), beep(1100, 0.2)) : beep(220, 0.3, 'square') }
    dispatch({ type: 'ANSWER', idx })
  }, [phase, idiom.correct, sound])

  const handleNext = useCallback(() => dispatch({ type: 'NEXT' }), [])
  const shareText = useMemo(() => {
    return `🪄 Idiomagic Score!\n\n${score}/${totalAnswered} correct (${percentage}%)\n🔥 Best streak: ${maxStreak}\n\nPlay at: idiomagic.app`
  }, [score, totalAnswered, percentage, maxStreak])

  const handleShare = useCallback(async () => {
    try { await navigator.clipboard.writeText(shareText); dispatch({ type: 'SHARE' }); setTimeout(() => dispatch({ type: 'SHARE' }), 2000) }
    catch { /* fallback */ }
  }, [shareText])

  // ── Progress ───────────────────────────────────────────────────────────
  const progressPct = (totalAnswered / TOTAL) * 100

  return (
    <div className="min-h-dvh flex flex-col relative overflow-hidden">
      {/* Fixed decorations */}
      <div className="fixed top-[-20vh] right-[-10vw] w-[40vw] h-[40vw] rounded-full bg-gradient-to-br from-amber-300/20 to-coral/10 dark:from-amber-500/5 dark:to-coral/5 blur-3xl pointer-events-none" />
      <div className="fixed bottom-[-15vh] left-[-10vw] w-[35vw] h-[35vw] rounded-full bg-gradient-to-tr from-deep-purple/15 to-deep-violet/10 dark:from-deep-purple/5 dark:to-deep-violet/5 blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-4 py-3 sm:px-6">
        <button onClick={() => dispatch({ type: daily ? 'DAILY' : 'RESET' })}
          className="touch-min flex items-center gap-2 font-display text-lg sm:text-xl font-bold bg-gradient-to-r from-amber-500 to-coral bg-clip-text text-transparent">
          🪄 Idiomagic
        </button>
        <div className="flex items-center gap-1.5">
          <button onClick={() => dispatch({ type: 'TOGGLE_SOUND' })}
            className="touch-min w-11 h-11 flex items-center justify-center rounded-xl glass hover:bg-white/90 dark:hover:bg-gray-800/90 transition-colors text-lg"
            aria-label={sound ? 'Mute' : 'Unmute'}>
            {sound ? '🔊' : '🔇'}
          </button>
          <button onClick={() => dispatch({ type: 'TOGGLE_DARK' })}
            className="touch-min w-11 h-11 flex items-center justify-center rounded-xl glass hover:bg-white/90 dark:hover:bg-gray-800/90 transition-colors text-lg"
            aria-label={dark ? 'Light mode' : 'Dark mode'}>
            {dark ? '☀️' : '🌙'}
          </button>
          <button onClick={() => dispatch({ type: daily ? 'DAILY' : 'RESET' })}
            className="touch-min w-11 h-11 flex items-center justify-center rounded-xl glass hover:bg-white/90 dark:hover:bg-gray-800/90 transition-colors text-lg"
            aria-label="New game">
            🔄
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-4 sm:px-6 pb-6 max-w-lg mx-auto w-full relative z-10">
        {/* Score bar */}
        <div className="glass rounded-2xl p-3 mb-4 flex items-center justify-around text-sm sm:text-base">
          <div className="flex items-center gap-1.5">
            <span className="text-amber-500">⭐</span>
            <span className="font-semibold">{score}<span className="text-gray-400 font-normal">/{totalAnswered}</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-coral">{streak > 0 ? '🔥' : '⚪'}</span>
            <span className="font-semibold">{streak}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-deep-purple">🎯</span>
            <span className="font-semibold">{totalAnswered ? `${percentage}%` : '—'}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-gray-200/60 dark:bg-gray-700/40 rounded-full mb-6 overflow-hidden">
          <div className="h-full progress-fill rounded-full transition-all duration-500 ease-out" style={{ width: `${progressPct}%` }} />
        </div>

        {/* Finished state */}
        {phase === 'finished' ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 animate-bounce-in">
            <div className="text-6xl">🎉</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-center bg-gradient-to-r from-amber-500 via-coral to-deep-purple bg-clip-text text-transparent">
              Game Over!
            </h2>
            <div className="glass rounded-2xl p-6 w-full text-center space-y-3">
              <p className="font-display text-5xl font-bold text-amber-500">{percentage}%</p>
              <p className="text-gray-500 dark:text-gray-400">
                {score}/{totalAnswered} correct{streak > 0 && ` · 🔥 ${streak} streak`}
              </p>
              <p className="text-gray-400 dark:text-gray-500 text-sm">
                Best streak: {maxStreak}
              </p>
            </div>
            <div className="flex gap-3 w-full">
              <button onClick={() => dispatch({ type: 'RESET' })}
                className="flex-1 touch-min py-3 rounded-2xl glass font-semibold text-base hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all">
                🔄 Play Again
              </button>
              <button onClick={handleShare}
                className="flex-1 touch-min py-3 rounded-2xl font-semibold text-base text-white transition-all"
                style={{ background: 'linear-gradient(135deg, #f59e0b, #f97066, #7c3aed)' }}>
                📋 Share
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Daily badge */}
            {daily && (
              <div className="text-center mb-3 animate-fade-in">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass text-xs font-semibold text-deep-purple dark:text-purple-300">
                  🌟 Daily Idiom
                </span>
              </div>
            )}

            {/* Card */}
            <div className="perspective flex-1 flex flex-col">
              <div className={`relative flex-1 preserve-3d transition-transform duration-600 ${phase === 'answered' ? 'rotate-y-180' : ''}`}
                style={{ transitionDuration: '0.6s' }}>

                {/* Front — question */}
                <div className={`absolute inset-0 backface-hidden glass rounded-3xl p-6 sm:p-8 flex flex-col ${phase === 'answered' ? 'pointer-events-none' : ''}`}>
                  <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
                    <span className="text-6xl sm:text-7xl animate-bounce-in">{idiom.emoji}</span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                      {idiom.idiom}
                    </h2>
                    <p className="text-gray-400 dark:text-gray-500 text-sm sm:text-base">
                      What does this idiom mean?
                    </p>
                  </div>

                  {/* Options */}
                  <div className="space-y-2.5 mt-4">
                    {shuffledOptions.map((opt, i) => {
                      const origIdx = idiom.options.indexOf(opt)
                      return (
                        <button key={i} onClick={() => handleAnswer(origIdx)}
                          disabled={phase !== 'playing'}
                          className={`w-full touch-min p-4 rounded-2xl text-left text-sm sm:text-base font-medium transition-all duration-200
                            ${phase === 'playing'
                              ? 'glass hover:bg-amber-50 dark:hover:bg-gray-800/80 hover:shadow-md active:scale-[0.98]'
                              : selected === origIdx
                                ? isCorrect
                                  ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 border-2 border-emerald-400'
                                  : 'bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-200 border-2 border-red-400 animate-shake'
                                : 'glass opacity-60'
                            }`}>
                          <span className="inline-flex items-center gap-3">
                            <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold
                              ${phase === 'playing' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300' : ''}
                              ${phase === 'answered' && selected === origIdx ? (isCorrect ? 'bg-emerald-200 dark:bg-emerald-800 text-emerald-700' : 'bg-red-200 dark:bg-red-800 text-red-700') : ''}
                              ${phase === 'answered' && selected !== origIdx && origIdx === idiom.correct ? 'bg-emerald-200 dark:bg-emerald-800 text-emerald-700' : ''}`}>
                              {phase === 'answered' && origIdx === idiom.correct ? '✓' : String.fromCharCode(65 + i)}
                            </span>
                            {opt}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Back — answer */}
                <div className={`absolute inset-0 backface-hidden rotate-y-180 glass rounded-3xl p-6 sm:p-8 flex flex-col ${phase === 'playing' ? 'pointer-events-none' : ''}`}>
                  <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
                    <Confetti active={isCorrect} />
                    <span className={`text-5xl sm:text-6xl ${isCorrect ? 'animate-bounce-in' : 'animate-slide-up'}`}>
                      {isCorrect ? '🎉' : '😅'}
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold">
                      {isCorrect ? 'Correct!' : 'Not quite!'}
                    </h2>
                    <div className="w-full glass rounded-2xl p-4 sm:p-5 text-left space-y-3 animate-slide-up">
                      <div>
                        <p className="font-display font-semibold text-lg">{idiom.idiom}</p>
                        <p className="text-emerald-600 dark:text-emerald-400 font-medium mt-1">{idiom.meaning}</p>
                      </div>
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                        <p className="text-xs font-semibold text-amber-500 uppercase tracking-wider mb-1">💡 Origin Story</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{idiom.origin}</p>
                      </div>
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                        <p className="text-xs font-semibold text-deep-purple uppercase tracking-wider mb-1">📝 Example</p>
                        <p className="text-sm italic text-gray-500 dark:text-gray-400">"{idiom.example}"</p>
                      </div>
                    </div>
                  </div>

                  <button onClick={handleNext}
                    className="w-full touch-min py-4 rounded-2xl font-semibold text-base sm:text-lg text-white transition-all hover:scale-[1.02] active:scale-[0.98] mt-4"
                    style={{ background: 'linear-gradient(135deg, #f59e0b, #f97066, #7c3aed)' }}>
                    {current >= TOTAL - 1 ? '🏁 See Results' : '➡️ Next Idiom'}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Mode toggle */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <button onClick={() => dispatch({ type: 'DAILY' })}
            className={`touch-min px-4 py-2 rounded-xl text-xs font-semibold transition-all ${daily ? 'glass bg-deep-purple/10 dark:bg-deep-purple/20 text-deep-purple dark:text-purple-300' : 'glass text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}>
            🌟 Daily
          </button>
          <button onClick={() => dispatch({ type: 'RESET' })}
            className={`touch-min px-4 py-2 rounded-xl text-xs font-semibold transition-all ${!daily ? 'glass bg-amber-500/10 text-amber-600 dark:text-amber-300' : 'glass text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}>
            📚 All Idioms
          </button>
        </div>
      </main>

      {/* Share toast */}
      {showShare && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
          <div className="glass rounded-xl px-5 py-3 text-sm font-semibold text-emerald-600 dark:text-emerald-400 shadow-lg">
            📋 Copied to clipboard!
          </div>
        </div>
      )}
    </div>
  )
}

export default App
