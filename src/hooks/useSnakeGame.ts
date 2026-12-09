import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_DIFFICULTY, DIFFICULTIES, DIFFICULTY_IDS, DIRECTION_VECTORS, MAX_QUEUED_TURNS, STORAGE_KEYS,
} from '../config/constants';
import {
  createInitialSnake, hitsSelf, hitsWall, isOpposite, nextHead, randomFood, samePosition,
} from '../game/engine';
import { createBurst } from '../game/particles';
import { haptic } from '../lib/haptics';
import { readStorage, writeStorage } from '../lib/storage';
import type { Difficulty, Direction, Frame, GameStatus, Position } from '../types';
import { usePersistentState } from './usePersistentState';

export function useSnakeGame() {
  const [difficulty, setDifficultyState] = usePersistentState<Difficulty>(STORAGE_KEYS.difficulty, DEFAULT_DIFFICULTY, DIFFICULTY_IDS);
  const [status, setStatusState] = useState<GameStatus>('idle');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => parseInt(readStorage(STORAGE_KEYS.highScore) ?? '0', 10) || 0);
  const [isNewBest, setIsNewBest] = useState(false);

  const frameRef = useRef<Frame>({ snake: [], food: { x: 10, y: 10 }, direction: { x: 1, y: 0 }, particles: [] });
  const statusRef = useRef<GameStatus>('idle');
  const difficultyRef = useRef(difficulty);
  const scoreRef = useRef(0);
  const bestRef = useRef(best);
  const queueRef = useRef<Position[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const setStatus = useCallback((s: GameStatus) => { statusRef.current = s; setStatusState(s); }, []);
  const stopTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  const endGame = useCallback(() => {
    stopTimer();
    setStatus('gameover');
    if (scoreRef.current > bestRef.current) {
      bestRef.current = scoreRef.current;
      setBest(scoreRef.current);
      writeStorage(STORAGE_KEYS.highScore, String(scoreRef.current));
      setIsNewBest(true);
      haptic('success');
    } else {
      setIsNewBest(false);
      haptic('error');
    }
  }, [setStatus, stopTimer]);

  const step = useCallback(() => {
    const frame = frameRef.current;
    const queued = queueRef.current.shift();
    if (queued) frame.direction = queued;

    const head = nextHead(frame.snake[0], frame.direction);
    if (hitsWall(head) || hitsSelf(frame.snake, head)) return endGame();

    frame.snake.unshift(head);
    if (!samePosition(head, frame.food)) {
      frame.snake.pop();
      return;
    }
    scoreRef.current += DIFFICULTIES[difficultyRef.current].points;
    setScore(scoreRef.current);
    frame.particles.push(...createBurst(frame.food));
    haptic('medium');
    const food = randomFood(frame.snake);
    if (food) frame.food = food;
    else endGame(); // board is full
  }, [endGame]);

  const startTimer = useCallback(() => {
    stopTimer();
    timerRef.current = setInterval(step, DIFFICULTIES[difficultyRef.current].speedMs);
  }, [step, stopTimer]);

  const start = useCallback(() => {
    const frame = frameRef.current;
    frame.snake = createInitialSnake();
    frame.direction = { x: 1, y: 0 };
    frame.particles = [];
    frame.food = randomFood(frame.snake) ?? frame.food;
    queueRef.current = [];
    scoreRef.current = 0;
    setScore(0);
    setIsNewBest(false);
    setStatus('playing');
    startTimer();
    haptic('light');
  }, [setStatus, startTimer]);

  const togglePause = useCallback(() => {
    if (statusRef.current === 'playing') {
      setStatus('paused');
      stopTimer();
    } else if (statusRef.current === 'paused') {
      setStatus('playing');
      startTimer();
    } else return;
    haptic('light');
  }, [setStatus, startTimer, stopTimer]);

  const turn = useCallback((name: Direction) => {
    if (statusRef.current !== 'playing') return;
    const next = DIRECTION_VECTORS[name];
    const queue = queueRef.current;
    const last = queue[queue.length - 1] ?? frameRef.current.direction;
    if (isOpposite(next, last) || samePosition(next, last) || queue.length >= MAX_QUEUED_TURNS) return;
    queue.push(next);
    haptic('tick');
  }, []);

  const setDifficulty = useCallback((d: Difficulty) => {
    if (statusRef.current === 'playing') return;
    difficultyRef.current = d;
    setDifficultyState(d);
    haptic('tick');
  }, [setDifficultyState]);

  // Pause when the tab is hidden; clear the timer on unmount
  useEffect(() => {
    const onVisibility = () => { if (document.hidden && statusRef.current === 'playing') togglePause(); };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      stopTimer();
    };
  }, [togglePause, stopTimer]);

  return { frameRef, status, score, best, isNewBest, difficulty, setDifficulty, start, togglePause, turn };
}
