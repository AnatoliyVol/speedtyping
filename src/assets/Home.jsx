// src/assets/Home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const HEADER_HEIGHT = 64;

const Home = () => {
  const navigate = useNavigate();

  const baseCardStyle = {
    borderRadius: 20,
    boxShadow: '0 10px 30px #00000066',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: '20px 24px',
    color: '#e0f8ff',
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(135deg, #202b30, #182125)',
    border: '1px solid #233b3e',
    transition: 'transform .18s ease, box-shadow .18s ease, border-color .18s ease',
  };

  const titleStyle = {
    fontSize: '1.3rem',
    fontWeight: 700,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#41e8e0',
    marginBottom: 6,
  };

  const subtitleStyle = {
    fontSize: '0.94rem',
    opacity: 0.8,
  };

  const hoverEnter = e => {
    e.currentTarget.style.transform = 'translateY(-4px)';
    e.currentTarget.style.boxShadow = '0 16px 40px #0f8f7f99';
    e.currentTarget.style.borderColor = '#41e8e0';
  };

  const hoverLeave = e => {
    e.currentTarget.style.transform = 'none';
    e.currentTarget.style.boxShadow = '0 10px 30px #00000066';
    e.currentTarget.style.borderColor = '#233b3e';
  };

  const placeColor = (i) => {
    if (i === 0) return '#ffd700';   // золото
    if (i === 1) return '#d0d0ff';   // серебро
    if (i === 2) return '#ffcc99';   // бронза
    return '#8794a1ff';
  };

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
          Витрина
        </span>

        <div style={{ flex: 1 }} />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #41e8e0, #22bbaa)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#132d2e',
              fontWeight: 800,
              fontSize: 16,
              cursor: 'pointer',
            }}
            onClick={() => navigate('/profile')}
          >
            U
          </div>
          <div
            style={{ textAlign: 'right', cursor: 'pointer' }}
            onClick={() => navigate('/profile')}
          >
            <div style={{ fontWeight: 600 }}>Ваше Имя</div>
            <div style={{ fontSize: 12, color: '#8fd5cf' }}>Уровень 1</div>
          </div>
        </div>
      </div>

      {/* Секция с плитками */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '32px 32px 40px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 1100,
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
          }}
        >
          {/* ВЕРХНИЙ РЯД: квадрат слева, длинный справа */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(180px, 260px) minmax(0, 1fr)',
              columnGap: 32,
              alignItems: 'stretch',
            }}
          >
            {/* ЛЕВЫЙ ВЕРХНИЙ — ТРЕНАЖЁР ДНЯ */}
            <div
              style={{
                ...baseCardStyle,
                height: 200,
              }}
              onMouseEnter={hoverEnter}
              onMouseLeave={hoverLeave}
              onClick={() => navigate('/daily')}

            >
              <div style={titleStyle}>Тренажёр дня</div>
              <div style={subtitleStyle}>
                Ежедневное испытание. В разработке.
              </div>
            </div>

            {/* ПРАВЫЙ ВЕРХНИЙ — ЛИДЕРЫ (мини-лидерборд) */}
            <div
              style={{
                ...baseCardStyle,
                height: 200,
              }}
              onMouseEnter={hoverEnter}
              onMouseLeave={hoverLeave}
              onClick={() => navigate('/leaderboard')}
            >
              <div style={titleStyle}>Лидеры</div>
              <div style={subtitleStyle}>
                Таблица лучших результатов и рейтинги.
              </div>

              <div style={{ marginTop: 14, width: '100%' }}>
                {[
                  { name: 'PlayerOne', speed: 520 },
                  { name: 'TypeMaster', speed: 490 },
                  { name: 'FastCoder', speed: 470 },
                ].map((p, i) => (
                  <div
                    key={p.name}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 13,
                      opacity: 0.9,
                      marginTop: i === 0 ? 0 : 4,
                    }}
                  >
                    <span style={{ color: placeColor(i) }}>
                      {i + 1}. {p.name}
                    </span>
                    <span style={{ color: '#35e894' }}>{p.speed} зн/мин</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* НИЖНИЙ РЯД: длинный слева, квадрат справа */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(180px, 260px)',
              columnGap: 32,
              alignItems: 'stretch',
            }}
          >
            {/* ЛЕВЫЙ НИЖНИЙ — ТРЕНАЖЁР */}
            <div
              style={{
                ...baseCardStyle,
                height: 200,
              }}
              onMouseEnter={hoverEnter}
              onMouseLeave={hoverLeave}
              onClick={() => navigate('/trainer')}
            >
              <div style={titleStyle}>Тренажёр</div>
              <div style={subtitleStyle}>
                Скоропечатание с подсветкой клавиш и статистикой.
              </div>
            </div>

            {/* ПРАВЫЙ НИЖНИЙ — ПРОФИЛЬ (мини-профиль) */}
            <div
              style={{
                ...baseCardStyle,
                height: 200,
              }}
              onMouseEnter={hoverEnter}
              onMouseLeave={hoverLeave}
              onClick={() => navigate('/profile')}
            >
              <div style={titleStyle}>Профиль</div>
              <div style={subtitleStyle}>
                Статистика, прогресс, настройки аккаунта.
              </div>

              <div
                style={{
                  marginTop: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  fontSize: 13,
                  opacity: 0.9,
                }}
              >
                <div>
                  <span style={{ color: '#faf763' }}>Уровень:&nbsp;</span>
                  <span>1</span>
                </div>
                <div>
                  <span style={{ color: '#35e894' }}>
                    Лучшая скорость:&nbsp;
                  </span>
                  <span>None</span>
                </div>
                <div>
                  <span style={{ color: '#5086ff' }}>
                    Лучшая точность:&nbsp;
                  </span>
                  <span>None</span>
                </div>
                <div>
                  <span style={{ color: '#ffb86c' }}>Сессий:&nbsp;</span>
                  <span>1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
