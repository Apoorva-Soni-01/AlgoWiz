import React, { useEffect, useRef, useState, useCallback } from 'react';
import { VisualizerProvider, useVisualizer } from './context/VisualizerContext';
import { fetchAlgorithms } from './utils/api';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import SortVisualizer from './components/Visualizer/SortVisualizer';
import GraphVisualizer from './components/Visualizer/GraphVisualizer';
import { useVisualizerControls } from './hooks/useVisualizerControls';
import { GRAPH_ALGOS, TITLE_MAP } from './utils/constants';
import styles from './App.module.css';

function AppInner() {
  const {
    currentAlgo, setCurrentAlgo,
    array, setArray, arraySize, setArraySize,
    delay, setDelay, setPaused,
    status, stepText, stepCount,
  } = useVisualizer();

  const sortCanvasRef = useRef(null);
  const graphRef = useRef(null);
  const [customArrayInput, setCustomArrayInput] = useState('');

  const { start, pause, reset, generateArray, renderBars } = useVisualizerControls({
    sortCanvasRef,
    graphRef,   // pass the whole graphRef so the hook can lazily call .getSvg() at runtime
  });

  // Initial array generation
  useEffect(() => {
    const arr = generateArray(30);
    setArray(arr);
    // renderBars is called inside reset / generateArray flow
  }, []); // eslint-disable-line

  // Render bars whenever array changes
  useEffect(() => {
    if (!GRAPH_ALGOS.includes(currentAlgo) && array.length && sortCanvasRef.current) {
      renderBars(array);
    }
  }, [array, currentAlgo]); // eslint-disable-line

  useEffect(() => {
    fetchAlgorithms().catch(() => {});
  }, []);

  const handleSelectAlgo = useCallback((key) => {
    setCurrentAlgo(key);
    reset(false);
    if (GRAPH_ALGOS.includes(key)) {
      setTimeout(() => graphRef.current?.build(), 50);
    }
  }, [setCurrentAlgo, reset]);

  const handleStart = useCallback(() => {
    const nodes = graphRef.current?.getNodes?.() || [];
    const edges = graphRef.current?.getEdges?.() || [];
    start(nodes, edges);
  }, [start]);

  const handlePause = useCallback(() => {
    const nodes = graphRef.current?.getNodes?.() || [];
    const edges = graphRef.current?.getEdges?.() || [];
    pause(nodes, edges);
  }, [pause]);

  const handleReset = useCallback(() => {
    reset();
    if (GRAPH_ALGOS.includes(currentAlgo)) {
      setTimeout(() => graphRef.current?.build(), 50);
    }
  }, [reset, currentAlgo]);

  const handleSizeChange = useCallback((size) => {
    setArraySize(size);
    const arr = generateArray(size);
    setArray(arr);
  }, [setArraySize, generateArray, setArray]);

  const handleApplyCustomArray = useCallback(() => {
    const parsed = customArrayInput
      .split(',')
      .map(s => parseInt(s.trim()))
      .filter(n => !isNaN(n) && n >= 1 && n <= 200);
    if (parsed.length < 2) return;
    setArray(parsed);
    setArraySize(parsed.length);
    reset(true);
  }, [customArrayInput, setArray, setArraySize, reset]);

  const isGraph = GRAPH_ALGOS.includes(currentAlgo);
  const title = TITLE_MAP[currentAlgo];

  return (
    <div className={styles.appRoot}>
      <Header />
      <div className={styles.layout}>
        <Sidebar
          onSelectAlgo={handleSelectAlgo}
          onStart={handleStart}
          onPause={handlePause}
          onReset={handleReset}
          onSpeedChange={setDelay}
          onSizeChange={handleSizeChange}
          onApplyCustomArray={handleApplyCustomArray}
          customArrayInput={customArrayInput}
          onCustomArrayInputChange={setCustomArrayInput}
        />

        <main className={styles.main}>
          {/* Canvas header */}
          <div className={styles.canvasHeader}>
            <div className={styles.algoTitle}>
              {title.label} <span>{title.suffix}</span>
            </div>
            <div className={`${styles.statusPill} ${styles[status]}`}>{status}</div>
          </div>

          {/* Canvas area */}
          <div className={styles.canvasWrap}>
            <SortVisualizer canvasRef={sortCanvasRef} visible={!isGraph} />
            <GraphVisualizer ref={graphRef} visible={isGraph} />
          </div>

          {/* Step info bar */}
          <div className={styles.stepInfo}>
            <span className={styles.stepLabel}>Step</span>
            <span className={styles.stepText}>{stepText}</span>
            {stepCount != null && (
              <span className={styles.stepCount}>step {stepCount}</span>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <VisualizerProvider>
      <AppInner />
    </VisualizerProvider>
  );
}
