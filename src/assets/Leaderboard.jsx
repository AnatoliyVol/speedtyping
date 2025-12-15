// src/assets/Leaderboard.jsx
import React from 'react';

const HEADER_HEIGHT = 64;

const LEADERS = [
  { name: 'PlayerOne',    speed: 520, accuracy: 98, sessions: 340 },
  { name: 'TypeMaster',   speed: 490, accuracy: 97, sessions: 280 },
  { name: 'FastCoder',    speed: 470, accuracy: 96, sessions: 250 },
  { name: 'NightTyper',   speed: 430, accuracy: 95, sessions: 210 },
  { name: 'SharpKeys',    speed: 410, accuracy: 94, sessions: 190 },
  { name: 'MonoHero',     speed: 390, accuracy: 93, sessions: 170 },
  { name: 'KeyStorm',     speed: 370, accuracy: 92, sessions: 150 },
  { name: 'LaserFingers', speed: 360, accuracy: 91, sessions: 130 },
];

const rowBg = (index) => {
  if (index === 0) {
    return 'linear-gradient(90deg, #ffd70033, #fff5cc11)';
  }
  if (index === 1) {
    return 'linear-gradient(90deg, #c0c0c033, #f2f2f211)';
  }
  if (index === 2) {
    return 'linear-gradient(90deg, #cd7f3233, #ffe0c011)';
  }
  return '#181d21';
};

const Leaderboard = () => {
  return (
    <div
      style={{
        width: '100vw',
        minHeight: '100vh',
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
          Списки лидеров
        </span>
      </div>

      {/* Контент — прижат к верху */}
      <div
        style={{
          flex: 1,
          display: 'block',
          paddingTop: 16,
          paddingBottom: 24,
          paddingLeft: 24,
          paddingRight: 24,
        }}
      >
        <div
          style={{
            width: '90%',
            margin: '0 auto',        // ← центрирование блока со списком
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <p
            style={{
              marginTop: 0,
              marginBottom: 4,
              opacity: 0.85,
              fontSize: '0.96rem',
              textAlign: 'center',
            }}
          >
          </p>

          <div
            style={{
              background: '#20252a',
              borderRadius: 16,
              boxShadow: '0 6px 20px #00000080',
              padding: 18,
              width: '100%',
            }}
          >
            {/* Заголовок таблицы */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '60px 1fr 120px 120px 120px',
                gap: 12,
                padding: '6px 10px 10px 10px',
                borderBottom: '1px solid #2c353a',
                fontSize: '0.9rem',
                opacity: 0.8,
              }}
            >
              <div>#</div>
              <div>Игрок</div>
              <div style={{ textAlign: 'right' }}>Скорость</div>
              <div style={{ textAlign: 'right' }}>Точность</div>
              <div style={{ textAlign: 'right' }}>Сессий</div>
            </div>

            {/* Строки лидеров */}
            <div>
              {LEADERS.map((player, index) => (
                <div
                  key={player.name}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '60px 1fr 120px 120px 120px',
                    gap: 12,
                    alignItems: 'center',
                    padding: '8px 10px',
                    marginTop: 6,
                    borderRadius: 10,
                    background: rowBg(index),
                    boxShadow:
                      index <= 2
                        ? '0 0 12px #00000080'
                        : '0 1px 4px #00000066',
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      color:
                        index === 0
                          ? '#ffd700'
                          : index === 1
                          ? '#d0d0ff'
                          : index === 2
                          ? '#ffcc99'
                          : '#e0f0ff',
                    }}
                  >
                    {index + 1}
                  </div>
                  <div
                    style={{
                      fontWeight: index <= 2 ? 700 : 500,
                    }}
                  >
                    {player.name}
                  </div>
                  <div style={{ textAlign: 'right', color: '#35e894' }}>
                    {player.speed} зн/мин
                  </div>
                  <div style={{ textAlign: 'right', color: '#5086ff' }}>
                    {player.accuracy}%
                  </div>
                  <div style={{ textAlign: 'right', opacity: 0.9 }}>
                    {player.sessions}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p
            style={{
              margin: 0,
              fontSize: '0.85rem',
              opacity: 0.6,
              textAlign: 'center',
            }}
          >
          </p>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
