/*
 * From Uiverse.io by Vosoone - https://uiverse.io/Vosoone/jolly-sheep-54
 * MIT License, Copyright (c) Vosoone (Vosoone)
 */

import React from 'react';
import styles from './AnimatedBrowserLoader.module.css';

export const AnimatedBrowserLoader: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div className={`${styles.mainContainer} ${className}`}>
      <div className={styles.loader}>
        <svg
          viewBox="0 0 900 900"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-label="Loading"
        >
          <defs>
            <linearGradient
              id="uiverseTraceGradient1"
              x1="250"
              y1="120"
              x2="100"
              y2="200"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#00ccff" stopOpacity="1" />
              <stop offset="100%" stopColor="#00ccff" stopOpacity="0.5" />
            </linearGradient>

            <linearGradient
              id="uiverseTraceGradient2"
              x1="650"
              y1="120"
              x2="800"
              y2="300"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#00ccff" stopOpacity="1" />
              <stop offset="100%" stopColor="#00ccff" stopOpacity="0.5" />
            </linearGradient>

            <linearGradient
              id="uiverseTraceGradient3"
              x1="250"
              y1="380"
              x2="400"
              y2="400"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#00ccff" stopOpacity="1" />
              <stop offset="100%" stopColor="#00ccff" stopOpacity="0.5" />
            </linearGradient>

            <linearGradient
              id="uiverseTraceGradient4"
              x1="650"
              y1="120"
              x2="500"
              y2="100"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#00ccff" stopOpacity="1" />
              <stop offset="100%" stopColor="#00ccff" stopOpacity="0.5" />
            </linearGradient>
          </defs>

          <g>
            <g>
              {[0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400, 1500, 1600].map(
                (x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1="0"
                    x2={x}
                    y2="100%"
                    className={styles.gridLine}
                  />
                )
              )}
            </g>

            <g>
              {[100, 200, 300, 400, 500, 600, 700, 800].map((y) => (
                <line
                  key={`h-${y}`}
                  x1="0"
                  y1={y}
                  x2="100%"
                  y2={y}
                  className={styles.gridLine}
                />
              ))}
            </g>
          </g>

          <g className={styles.browser} transform="translate(0, 200)">
            <rect
              x="250"
              y="120"
              width="400"
              height="260"
              rx="8"
              ry="8"
              className={styles.browserFrame}
            />
            <rect
              x="250"
              y="120"
              width="400"
              height="30"
              rx="8"
              ry="8"
              className={styles.browserTop}
            />
            <text x="294" y="140" textAnchor="middle" className={styles.loadingText}>
              Loading...
            </text>

            <rect x="270" y="160" width="360" height="20" className={styles.skeleton} />
            <rect x="270" y="190" width="200" height="15" className={styles.skeleton} />
            <rect x="270" y="215" width="300" height="15" className={styles.skeleton} />
            <rect x="270" y="240" width="360" height="90" className={styles.skeleton} />
            <rect x="270" y="340" width="180" height="20" className={styles.skeleton} />
          </g>

          <g transform="translate(0, 200)">
            <path d="M100 300 H250 V120" className={styles.traceFlow} />
            <path d="M800 200 H650 V380" className={styles.traceFlow} />
            <path d="M400 520 V380 H250" className={styles.traceFlow} />
            <path d="M500 50 V120 H650" className={styles.traceFlow} />
          </g>
        </svg>
      </div>
    </div>
  );
};
