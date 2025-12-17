// src/assets/DailyTrainer.jsx
import React, { useState, useRef, useEffect } from 'react';

const HEADER_HEIGHT = 64;

// возьмём только тестовые тексты
const dailyTexts = [
  'Летний вечер медленно опускается на город теплый ветер шевелит листву деревьев и в окнах домов загорается мягкий желтый свет',
  'Зимний рассвет встречает тишиной розовый свет ложится на крыши домов а снег под ногами скрипит и переливается в холодном воздухе',
  // можешь добавить ещё пары штук
];

const DailyTrainer = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [pos, setPos] = useState(0);
  const [errors, setErrors] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [finished, setFinished] = useState(false);
  const [finalSpeed, setFinalSpeed] = useState(0);
  const areaRef = useRef(null);

  const text = dailyTexts[textIndex];

  useEffect(() => {
    areaRef.current && areaRef.current.focus();
  }, [textIndex]);

  const reset = () => {
    setPos(0);
    setErrors(0);
    setStartTime(null);
    setFinished(false);
    setFinalSpeed(0);
    areaRef.current && areaRef.current.focus();
  };

  const handleKeyDown = (e) => {
    if (finished) return;
    const ch = e.key;

    if (startTime === null && ch.length === 1) {
      setStartTime(Date.now());
    }

    if (ch === text[pos]) {
      setPos(p => p + 1);
      if (pos + 1 >= text.length) {
        finish(pos + 1);
      }
    } else if (ch.length === 1) {
      setErrors(e => e + 1);
    }
  };

  const finish = (finalPos) => {
    const endPos = finalPos ?? pos;
    const endTime = Date.now();
    let speed = 0;

    if (startTime) {
      const elapsedSec = (endTime - startTime) / 1000;
      speed = elapsedSec > 0 ? Math.round((endPos / elapsedSec) * 60) : 0;
    }

    setFinalSpeed(speed);
    setFinished(true);
  };

  const elapsed =
    startTime != null
      ? ((finished ? Date.now() : performance.now()) - startTime) / 1000
      : 0;

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100vw',
        boxSizing: 'border-box',
        background: '#161616',
        color: '#e0f0ff',
        fontFamily: `'Segoe UI', 'Roboto', Arial, sans-serif`,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Шапка */}
      <div
        style={{
          height: HEADER_HEIGHT,
          display: 'flex',
          alignItems: 'center',
          padding: '0 32px',
          borderBottom: '1px solid #233236',
          boxShadow: '0 4px 18px #00000055',
          background: '#181f23',
          position: 'sticky',
          top: 0,
          zIndex: 5,
        }}
      >
        <span
          style={{
            fontSize: '1.4rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#41e8e0',
          }}
        >
          Тренажёр дня
        </span>
      </div>

      {/* Контент */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '32px 24px',
          gap: 24,
        }}
      >
        <div style={{ maxWidth: 900, width: '100%' }}>
          <div
            style={{
              marginBottom: 10,
              fontSize: 16,
              opacity: 0.8,
            }}
          >
            Напечатайте текст как можно быстрее. Считается только скорость и
            количество ошибок.
          </div>

          <div
            style={{
              background: '#19191c',
              borderRadius: 10,
              padding: '18px 24px',
              boxShadow: '0 1px 16px #12496415',
              minHeight: 130,
              cursor: 'text',
            }}
            onClick={() => areaRef.current && areaRef.current.focus()}
          >
            <div
              ref={areaRef}
              tabIndex={0}
              onKeyDown={handleKeyDown}
              style={{
                outline: 'none',
                fontFamily: `'Fira Mono','Consolas','Menlo',monospace`,
                fontSize: '1.1rem',
                lineHeight: '1.8rem',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {Array.from(text).map((ch, i) => {
                const isDone = i < pos;
                const isActive = i === pos && !finished;
                const displayCh = ch === ' ' ? '\u00A0' : ch;
                return (
                  <span
                    key={i}
                    style={{
                      padding: '0 1px',
                      borderBottom: isActive ? '2px solid #18f1e6' : 'none',
                      color: isDone ? '#35e894' : '#e0e7ef',
                    }}
                  >
                    {displayCh}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Статистика */}
        <div
          style={{
            display: 'flex',
            gap: 24,
            flexWrap: 'wrap',
            maxWidth: 900,
            width: '100%',
          }}
        >
          <div
            style={{
              flex: 1,
              minWidth: 220,
              background: '#242e33',
              borderRadius: 16,
              padding: '16px 18px',
              boxShadow: '0 8px 24px #14424c66',
            }}
          >
            <div style={{ marginBottom: 6 }}>
              <span style={{ color: '#35e894' }}>Скорость:&nbsp;</span>
              {finalSpeed} зн/мин
            </div>
            <div style={{ marginBottom: 6 }}>
              <span style={{ color: '#ff7878' }}>Ошибок:&nbsp;</span>
              {errors}
            </div>
            <div>
              <span style={{ color: '#faf763' }}>Время:&nbsp;</span>
              {elapsed > 0 && elapsed < 600 ? elapsed.toFixed(1) : '0.0'} сек
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <button
              onClick={reset}
              style={{
                borderRadius: 9,
                border: '2px solid #0dc5b8',
                padding: '8px 22px',
                background: '#11191a',
                color: '#41e8e0',
                fontWeight: 600,
                letterSpacing: '1px',
                fontSize: '0.98em',
                cursor: 'pointer',
              }}
            >
              Сбросить
            </button>
            <button
              onClick={() =>
                setTextIndex(i => (i + 1) % dailyTexts.length) || reset()
              }
              style={{
                borderRadius: 9,
                border: '2px solid #5086ff',
                padding: '8px 22px',
                background: '#11191a',
                color: '#86b5ff',
                fontWeight: 600,
                letterSpacing: '1px',
                fontSize: '0.98em',
                cursor: 'pointer',
              }}
            >
              Другой текст
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyTrainer;
