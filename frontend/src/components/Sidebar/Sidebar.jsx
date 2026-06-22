import React from 'react';
import styles from './Sidebar.module.css';
import Legend from '../Legend/Legend';
import { COMPLEXITY_MAP, GRAPH_ALGOS } from '../../utils/constants';
import { useVisualizer } from '../../context/VisualizerContext';

const SORTING_ALGOS = [
  { key: 'bubble',    label: 'Bubble Sort' },
  { key: 'selection', label: 'Selection Sort' },
  { key: 'insertion', label: 'Insertion Sort' },
  { key: 'merge',     label: 'Merge Sort' },
  { key: 'quick',     label: 'Quick Sort' },
];

const GRAPH_ALGO_LIST = [
  { key: 'bfs', label: 'Breadth First Search' },
  { key: 'dfs', label: 'Depth First Search' },
];

const Sidebar = ({
  onSelectAlgo,
  onStart,
  onPause,
  onReset,
  onSpeedChange,
  onSizeChange,
  onApplyCustomArray,
  customArrayInput,
  onCustomArrayInputChange,
}) => {
  const { currentAlgo, running, paused, delay, arraySize } = useVisualizer();
  const complexity = COMPLEXITY_MAP[currentAlgo];
  const isGraph = GRAPH_ALGOS.includes(currentAlgo);

  return (
    <aside className={styles.sidebar}>
      {/* Sorting algorithms */}
      <div>
        <div className={styles.sectionLabel}>Sorting Algorithms</div>
        <div className={styles.algoGroup}>
          {SORTING_ALGOS.map(({ key, label }) => (
            <button
              key={key}
              className={`${styles.algoBtn} ${currentAlgo === key ? styles.active : ''}`}
              onClick={() => onSelectAlgo(key)}
            >
              <span className={styles.dot} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Graph algorithms */}
      <div>
        <div className={styles.sectionLabel}>Graph Traversal</div>
        <div className={styles.algoGroup}>
          {GRAPH_ALGO_LIST.map(({ key, label }) => (
            <button
              key={key}
              className={`${styles.algoBtn} ${currentAlgo === key ? styles.active : ''}`}
              onClick={() => onSelectAlgo(key)}
            >
              <span className={styles.dot} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controlGroup}>
        <div className={styles.sectionLabel}>Controls</div>
        <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={onStart} disabled={running}>
          ▶&nbsp; Start
        </button>
        <button className={`${styles.btn} ${styles.btnSecondary}`} onClick={onPause} disabled={!running}>
          {paused ? '▶\u00a0 Resume' : '⏸\u00a0 Pause'}
        </button>
        <button className={`${styles.btn} ${styles.btnDanger}`} onClick={() => onReset()}>
          ↺&nbsp; Reset
        </button>
      </div>

      {/* Speed */}
      <div>
        <div className={styles.sectionLabel}>Speed</div>
        <div className={styles.sliderWrap}>
          <div className={styles.sliderLabel}>
            Delay <span>{delay}ms</span>
          </div>
          <input type="range" min="10" max="500" value={delay} onChange={e => onSpeedChange(Number(e.target.value))} />
        </div>
      </div>

      {/* Custom array (sorting only) */}
      {!isGraph && (
        <div>
          <div className={styles.sectionLabel}>Custom Array</div>
          <div className={styles.inputWrap}>
            <label>Comma-separated values (1–100)</label>
            <input
              className={styles.customInput}
              placeholder="e.g. 42,17,85,3,66"
              value={customArrayInput}
              onChange={e => onCustomArrayInputChange(e.target.value)}
            />
            <button className={`${styles.btn} ${styles.btnSecondary}`} onClick={onApplyCustomArray}>
              Apply Array
            </button>
          </div>
          <div style={{ height: 8 }} />
          <div className={styles.inputWrap}>
            <label>Array size</label>
            <input type="range" min="5" max="60" value={arraySize} onChange={e => onSizeChange(Number(e.target.value))} />
            <div className={styles.sliderLabel}>Size <span>{arraySize}</span></div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div>
        <div className={styles.sectionLabel}>Legend</div>
        <Legend currentAlgo={currentAlgo} />
      </div>

      {/* Complexity */}
      <div className={styles.complexity}>
        <div>Time: <span className={styles.val}>{complexity.time}</span></div>
        <div>Space: <span className={styles.val}>{complexity.space}</span></div>
      </div>
    </aside>
  );
};

export default Sidebar;
