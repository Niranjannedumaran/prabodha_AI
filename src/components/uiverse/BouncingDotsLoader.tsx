/*
 * From Uiverse.io by mobinkakei - https://uiverse.io/mobinkakei/grumpy-turtle-41
 * MIT License, Copyright (c) mobinkakei (Mobeen)
 */

import React from 'react';
import styles from './BouncingDotsLoader.module.css';

export const BouncingDotsLoader: React.FC = () => {
  return (
    <div className={styles.wrapper} aria-label="Loading">
      <div className={styles.circle} />
      <div className={styles.circle} />
      <div className={styles.circle} />
      <div className={styles.shadow} />
      <div className={styles.shadow} />
      <div className={styles.shadow} />
    </div>
  );
};
