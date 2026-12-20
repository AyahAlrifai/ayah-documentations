import React from 'react';
import styles from '../EventDecorations.module.css';

const PRIMARY   = '#FFFFFF';   // snow white
const SECONDARY = '#C8102E';   // christmas red
const GLOW      = 'rgba(220, 240, 255, 0.35)';

// ── Snowflakes (varied sizes, speeds, positions) ───────────────
const SNOWFLAKES = [
  { left: '2%',  delay: '0s',    size: '14px', duration: '9s'   },
  { left: '7%',  delay: '2.2s',  size: '20px', duration: '12s'  },
  { left: '12%', delay: '4.1s',  size: '10px', duration: '8s'   },
  { left: '18%', delay: '1.1s',  size: '16px', duration: '10s'  },
  { left: '24%', delay: '3.4s',  size: '12px', duration: '11s'  },
  { left: '30%', delay: '0.6s',  size: '22px', duration: '13s'  },
  { left: '36%', delay: '5.0s',  size: '11px', duration: '8.5s' },
  { left: '42%', delay: '1.8s',  size: '17px', duration: '10.5s'},
  { left: '48%', delay: '3.9s',  size: '13px', duration: '9s'   },
  { left: '54%', delay: '0.3s',  size: '19px', duration: '12s'  },
  { left: '60%', delay: '2.7s',  size: '10px', duration: '8s'   },
  { left: '66%', delay: '4.6s',  size: '15px', duration: '11s'  },
  { left: '72%', delay: '1.4s',  size: '21px', duration: '13s'  },
  { left: '78%', delay: '3.1s',  size: '12px', duration: '9.5s' },
  { left: '84%', delay: '0.9s',  size: '18px', duration: '10s'  },
  { left: '90%', delay: '5.4s',  size: '11px', duration: '8.5s' },
  { left: '96%', delay: '2.0s',  size: '16px', duration: '11.5s'},
];

// ── String lights (red / green / gold) ─────────────────────────
const LIGHT_COLORS = ['#E53935', '#43A047', '#FFC107', '#1E88E5'];
const BULBS = Array.from({ length: 20 }, (_, i) => ({
  left:  `${2.5 + i * 5}%`,
  color: LIGHT_COLORS[i % LIGHT_COLORS.length],
  delay: `${(i * 0.37) % 1.8}s`,
}));

// ── Twinkling background stars ─────────────────────────────────
const STARS = [
  { left: '8%',  top: '30%', delay: '0s',   size: 2.5 },
  { left: '21%', top: '52%', delay: '0.9s', size: 2   },
  { left: '37%', top: '40%', delay: '1.6s', size: 2   },
  { left: '52%', top: '60%', delay: '0.4s', size: 3   },
  { left: '68%', top: '34%', delay: '1.2s', size: 2   },
  { left: '83%', top: '55%', delay: '0.7s', size: 2.5 },
  { left: '14%', top: '75%', delay: '1.9s', size: 2   },
  { left: '61%', top: '80%', delay: '1.0s', size: 2   },
];

function StringLights() {
  return (
    <div className={styles.stringRow}>
      {BULBS.map((b, i) => (
        <div key={i} className={styles.bulbPost} style={{ left: b.left }}>
          <div className={styles.bulbWire} />
          <div
            className={styles.bulb}
            style={{
              background:     b.color,
              boxShadow:      `0 0 8px ${b.color}, 0 0 18px ${b.color}80`,
              animationDelay: b.delay,
            }}
          />
        </div>
      ))}
    </div>
  );
}

export default function ChristmasEvent() {
  return (
    <div
      className={styles.overlay}
      style={{ '--ev-primary': PRIMARY, '--ev-secondary': SECONDARY, '--ev-glow': GLOW }}
    >
      {STARS.map((s, i) => (
        <span key={i} className={styles.star}
          style={{ left: s.left, top: s.top, animationDelay: s.delay,
            width: `${s.size}px`, height: `${s.size}px` }} />
      ))}

      <StringLights />

      {SNOWFLAKES.map((s, i) => (
        <span
          key={i}
          className={styles.snowflake}
          style={{
            left:              s.left,
            fontSize:          s.size,
            animationDelay:    s.delay,
            animationDuration: s.duration,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
