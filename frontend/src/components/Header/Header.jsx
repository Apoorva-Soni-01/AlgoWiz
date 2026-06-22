import React from 'react';
import styles from './Header.module.css';

const Header = () => (
  <header className={styles.header}>
    <div className={styles.logo}>
      algo<span className={styles.dot}>.</span>viz
    </div>
    <div className={styles.badge}>Algorithm Visualizer</div>
  </header>
);

export default Header;
