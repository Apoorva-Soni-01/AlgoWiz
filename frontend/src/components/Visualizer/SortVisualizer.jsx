import React from 'react';
import styles from './SortVisualizer.module.css';

const SortVisualizer = ({ canvasRef, visible }) => (
  <div
    ref={canvasRef}
    className={styles.sortCanvas}
    style={{ display: visible ? 'flex' : 'none' }}
  />
);

export default SortVisualizer;
