import { useCallback, useRef } from 'react';
import { useVisualizer } from '../context/VisualizerContext';
import { generateSortSteps } from '../utils/sortAlgorithms';
import { generateBFSSteps, generateDFSSteps } from '../utils/graphAlgorithms';
import { GRAPH_ALGOS } from '../utils/constants';
import { createSession, completeSession } from '../utils/api';

export function useVisualizerControls({ sortCanvasRef, graphRef }) {
  // Resolve the SVG element lazily at call time so we never capture a null ref
  const getGraphSvg = useCallback(() => graphRef?.current?.getSvg?.() || null, [graphRef]);
  const {
    currentAlgo, array, setArray, arraySize, delay,
    setRunning, setPaused, setStatus, setStepText, setStepCount,
    timerRef, animStepsRef, stepIdxRef,
  } = useVisualizer();

  const sessionIdRef = useRef(null);
  const sortedSetRef = useRef(new Set());

  // ── Helpers ──────────────────────────────────────────────────────────────
  const generateArray = useCallback((size) => {
    const len = size || arraySize;
    return Array.from({ length: len }, () => Math.floor(Math.random() * 90) + 10);
  }, [arraySize]);

  // ── Sort rendering ────────────────────────────────────────────────────────
  const renderBars = useCallback((arr, sortedSet = new Set()) => {
    if (!sortCanvasRef.current) return;
    const canvas = sortCanvasRef.current;
    canvas.innerHTML = '';
    const maxVal = Math.max(...arr);
    arr.forEach((val, idx) => {
      const bar = document.createElement('div');
      bar.className = 'bar' + (sortedSet.has(idx) ? ' sorted' : '');
      bar.style.height = `${(val / maxVal) * 85}%`;
      bar.dataset.idx = idx;
      canvas.appendChild(bar);
    });
  }, [sortCanvasRef]);

  const applySortStep = useCallback((step) => {
    if (!sortCanvasRef.current) return;
    const bars = sortCanvasRef.current.children;
    const maxVal = Math.max(...step.array);
    for (let i = 0; i < bars.length && i < step.array.length; i++) {
      bars[i].style.height = `${(step.array[i] / maxVal) * 85}%`;
    }
    for (let b of bars) {
      if (!sortedSetRef.current.has(parseInt(b.dataset.idx))) b.className = 'bar';
    }
    if (step.type === 'compare') step.indices?.forEach(i => { if (bars[i]) bars[i].className = 'bar comparing'; });
    else if (step.type === 'swap') step.indices?.forEach(i => { if (bars[i]) bars[i].className = 'bar swapping'; });
    else if (step.type === 'sorted') { sortedSetRef.current.add(step.sortedIdx); if (bars[step.sortedIdx]) bars[step.sortedIdx].className = 'bar sorted'; }
    else if (step.type === 'pivot') { if (bars[step.pivotIdx]) bars[step.pivotIdx].className = 'bar pivot'; }
    sortedSetRef.current.forEach(i => { if (bars[i]) bars[i].className = 'bar sorted'; });
  }, [sortCanvasRef]);

  // ── Graph rendering ───────────────────────────────────────────────────────
  const applyGraphStep = useCallback((step, nodes, edges) => {
    const svg = getGraphSvg();
    if (!svg) return;

    edges.forEach(([a, b]) => {
      const el = svg.querySelector(`#edge-${a}-${b}`) || svg.querySelector(`#edge-${b}-${a}`);
      if (el) { el.setAttribute('stroke', '#2a2a3e'); el.setAttribute('stroke-width', '2'); }
    });

    nodes.forEach(n => {
      const g = svg.querySelector(`#node-${n.id}`);
      if (!g) return;
      const circle = g.querySelector('circle');
      if (step.visited?.has(n.id)) {
        circle.setAttribute('fill', n.id === 0 ? '#1f3d2e' : '#2d2218');
        circle.setAttribute('stroke', n.id === 0 ? '#43e97b' : '#f7971e');
        circle.setAttribute('stroke-width', '2');
      } else {
        circle.setAttribute('fill', '#1a1a26');
        circle.setAttribute('stroke', '#6c63ff');
        circle.setAttribute('stroke-width', '2');
      }
    });

    if (step.current >= 0) {
      const g = svg.querySelector(`#node-${step.current}`);
      if (g) {
        const circle = g.querySelector('circle');
        circle.setAttribute('fill', '#3d1a26');
        circle.setAttribute('stroke', '#ff6584');
        circle.setAttribute('stroke-width', '3');
      }
    }

    if (step.highlightEdge) {
      const [a, b] = step.highlightEdge;
      const el = svg.querySelector(`#edge-${a}-${b}`) || svg.querySelector(`#edge-${b}-${a}`);
      if (el) { el.setAttribute('stroke', '#f7971e'); el.setAttribute('stroke-width', '3'); }
    }
  }, [getGraphSvg]);

  // ── Playback loop ─────────────────────────────────────────────────────────
  const runStep = useCallback((nodes, edges) => {
    const steps = animStepsRef.current;
    const idx = stepIdxRef.current;

    if (idx >= steps.length) {
      setStatus('done');
      setStepText('✓ Complete!');
      setRunning(false);
      if (sessionIdRef.current) {
        completeSession(sessionIdRef.current, steps.length).catch(() => {});
      }
      if (!GRAPH_ALGOS.includes(currentAlgo) && sortCanvasRef.current) {
        for (let b of sortCanvasRef.current.children) b.className = 'bar sorted';
      }
      return;
    }

    const step = steps[idx];
    stepIdxRef.current += 1;

    if (GRAPH_ALGOS.includes(currentAlgo)) {
      applyGraphStep(step, nodes, edges);
    } else {
      applySortStep(step);
    }

    setStepText(step.msg || '');
    setStepCount(stepIdxRef.current);

    timerRef.current = setTimeout(() => runStep(nodes, edges), delay);
  }, [currentAlgo, delay, animStepsRef, stepIdxRef, timerRef, applyGraphStep, applySortStep, setStatus, setStepText, setRunning, setStepCount, sortCanvasRef]);

  // ── Public controls ───────────────────────────────────────────────────────
  const start = useCallback(async (nodes, edges) => {
    sortedSetRef.current = new Set();
    stepIdxRef.current = 0;
    animStepsRef.current = GRAPH_ALGOS.includes(currentAlgo)
      ? (currentAlgo === 'bfs' ? generateBFSSteps() : generateDFSSteps())
      : generateSortSteps([...array], currentAlgo);

    setRunning(true);
    setPaused(false);
    setStatus('running');

    try {
      const { data } = await createSession({ algorithm: currentAlgo, arrayInput: array, arraySize, speed: delay });
      sessionIdRef.current = data._id;
    } catch (_) {}

    runStep(nodes, edges);
  }, [currentAlgo, array, arraySize, delay, animStepsRef, stepIdxRef, setRunning, setPaused, setStatus, runStep]);

  const pause = useCallback((nodes, edges) => {
    setPaused(prev => {
      if (prev) {
        setStatus('running');
        runStep(nodes, edges);
        return false;
      } else {
        clearTimeout(timerRef.current);
        setStatus('paused');
        return true;
      }
    });
  }, [timerRef, setStatus, runStep]);

  const reset = useCallback((keepArray, nodes) => {
    clearTimeout(timerRef.current);
    animStepsRef.current = [];
    stepIdxRef.current = 0;
    sortedSetRef.current = new Set();
    setRunning(false);
    setPaused(false);
    setStatus('idle');
    setStepText('Press Start to begin visualization');
    setStepCount(null);
    sessionIdRef.current = null;

    if (!GRAPH_ALGOS.includes(currentAlgo)) {
      const newArr = keepArray ? array : generateArray();
      setArray(newArr);
      renderBars(newArr);
    }
  }, [currentAlgo, array, timerRef, animStepsRef, stepIdxRef, setRunning, setPaused, setStatus, setStepText, setStepCount, setArray, generateArray, renderBars]);

  return { start, pause, reset, generateArray, renderBars };
}
