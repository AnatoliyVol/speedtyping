// src/components/Sidebar.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BUTTONS = [
  { icon: '📊', label: 'Витрина', route: '/' },
  { icon: '⌨️', label: 'Тренажёр', route: '/trainer' },
   { icon: '⏰', label: 'Тренажёр дня', route: '/daily' },
  { icon: '👤', label: 'Профиль', route: '/profile' },
  { icon: '🏆', label: 'Списки лидеров', route: '/leaderboard' },
];

const ICON_WIDTH = 60;
const HALF_PADDING = 14;
const BUTTON_HEIGHT = 58;
const GAP = 5;
const LABEL_FONT = '600 15px Arial, sans-serif';
const EXPANDED_BG = 'rgba(65,232,224,0.88)';
const HALF_BG = 'rgba(39,176,172,0.58)';
const HEADER_HEIGHT = 64;

function getLabelWidth(text) {
  const canvas =
    getLabelWidth.canvas || (getLabelWidth.canvas = document.createElement('canvas'));
  const ctx = canvas.getContext('2d');
  ctx.font = LABEL_FONT;
  return ctx.measureText(text).width;
}
function getTextColor(bgColor) {
  if (bgColor === EXPANDED_BG) return '#132d2e';
  return '#f5ffff';
}

const Sidebar = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const labelWidths = BUTTONS.map(
    b => Math.ceil(getLabelWidth(b.label)) + HALF_PADDING * 2
  );
  const navigate = useNavigate();

  return (
    <div
      style={{
        width: 0,
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 200,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: 0,
          height: '100%',
        }}
      >
        {BUTTONS.map((btn, idx) => {
          let state = 'collapsed';
          if (hoveredIdx === idx) state = 'expanded';
          else if (hoveredIdx === idx - 1 || hoveredIdx === idx + 1) state = 'half';

          let baseWidth = ICON_WIDTH;
          let bgColor = 'rgba(65,232,224,0.09)';
          let textColor = '#e8ffff';
          let opacity = 0.55;
          let showText = false;
          let zIndex = 10 + (state === 'expanded' ? 2 : state === 'half' ? 1 : 0);

          const label = btn.label;
          const contentWidth = labelWidths[idx];
          const expandedWidth = Math.max(ICON_WIDTH + contentWidth, ICON_WIDTH + 60);
          const halfWidth = Math.max(
            ICON_WIDTH + Math.ceil(contentWidth * 0.75),
            ICON_WIDTH + 46
          );

          let width = baseWidth;
          if (state === 'expanded') {
            width = expandedWidth;
            bgColor = EXPANDED_BG;
            textColor = getTextColor(bgColor);
            opacity = 1;
            showText = true;
          } else if (state === 'half') {
            width = halfWidth;
            bgColor = HALF_BG;
            textColor = getTextColor(bgColor);
            opacity = 0.9;
            showText = true;
          }

          return (
            <div
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => navigate(btn.route)}
              style={{
                position: 'absolute',
                left: 0,
                top: HEADER_HEIGHT + idx * (BUTTON_HEIGHT + GAP),
                width,
                minWidth: ICON_WIDTH,
                height: ICON_WIDTH,
                display: 'flex',
                alignItems: 'center',
                padding: '0 10px 0 6px',
                borderRadius: ICON_WIDTH / 2,
                background: bgColor,
                cursor: 'pointer',
                boxShadow:
                  state === 'expanded'
                    ? '0 2px 16px #138a89ab'
                    : state === 'half'
                    ? '0 1px 10px #138a8927'
                    : '0 0 8px rgba(0,0,0,0.45)',
                opacity,
                transition:
                  'width 0.22s cubic-bezier(.78,.27,.09,.95), ' +
                  'background 0.18s, color 0.13s, opacity 0.16s, top 0.19s',
                zIndex,
                pointerEvents: 'auto',
              }}
            >
              <span
                style={{
                  fontSize: 24,
                  textAlign: 'center',
                  minWidth: ICON_WIDTH,
                  color: textColor,
                  transition: 'color 0.16s, transform 0.16s',
                }}
              >
                {btn.icon}
              </span>
              {showText && (
                <span
                  style={{
                    marginLeft: HALF_PADDING,
                    fontWeight: 600,
                    fontSize: 15,
                    fontFamily: 'Arial, sans-serif',
                    whiteSpace: 'nowrap',
                    color: textColor,
                    opacity,
                    transition: 'color 0.16s, opacity 0.16s',
                  }}
                >
                  {label}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
