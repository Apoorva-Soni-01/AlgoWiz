import React from 'react';
import styles from './Legend.module.css';
import { SORT_LEGEND, GRAPH_LEGEND, GRAPH_ALGOS } from '../../utils/constants';

const Legend = ({ currentAlgo }) => {
  const items = GRAPH_ALGOS.includes(currentAlgo) ? GRAPH_LEGEND : SORT_LEGEND;
  return (
    <div className={styles.legend}>
      {items.map(({ color, label }) => (
        <div key={label} className={styles.item}>
          <div className={styles.dot} style={{ background: color }} />
          {label}
        </div>
      ))}
    </div>
  );
};

export default Legend;
