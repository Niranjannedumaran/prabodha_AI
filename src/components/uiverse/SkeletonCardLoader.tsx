/*
 * From Uiverse.io by Nawsome - https://uiverse.io/Nawsome/light-husky-91
 * MIT License, Copyright (c) Nawsome
 */

import React from 'react';
import styles from './SkeletonCardLoader.module.css';

export const SkeletonCardLoader: React.FC = () => {
  return (
    <div className={styles.loader} aria-hidden="true">
      <div className={styles.wrapper}>
        <div className={styles.circle} />
        <div className={styles.line1} />
        <div className={styles.line2} />
        <div className={styles.line3} />
        <div className={styles.line4} />
      </div>
    </div>
  );
};
