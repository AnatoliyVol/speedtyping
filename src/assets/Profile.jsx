// src/assets/Profile.jsx
import React, { useState, useEffect } from 'react';

const HEADER_HEIGHT = 64;

// ───────────────────────────────────────────────
// Мини‑версия профиля для витрины
// ───────────────────────────────────────────────
export const MiniProfile = ({ user }) => {
  const u =
    user ||
    {
      name: 'Ваше имя',
      email: 'you@example.com',
      level: 1,
      bestSpeed: 0,
      bestAccuracy: 0,
    };

  return (
    <div style={{ marginTop: 8 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 10,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #41e8e0, #22bbaa)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#132d2e',
            fontWeight: 800,
            fontSize: 20,
          }}
        >
          {(u.name || 'U').trim().charAt(0).toUpperCase()}
        </div>
        <div>
          <div style={{ fontWeight: 600 }}>{u.name}</div>
          <div style={{ fontSize: 12, color: '#8fd5cf' }}>
            Уровень {u.level}
          </div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>{u.email}</div>
        </div>
      </div>

      <div style={{ fontSize: 13, opacity: 0.85 }}>
        Лучшая скорость: <b>{u.bestSpeed} зн/мин</b>
      </div>
      <div style={{ fontSize: 13, opacity: 0.85 }}>
        Точность: <b>{u.bestAccuracy}%</b>
      </div>
    </div>
  );
};

// ───────────────────────────────────────────────
// Полная страница профиля
// ───────────────────────────────────────────────
const Profile = () => {
  const [user, setUser] = useState({
    name: 'Ваше имя',
    email: 'you@example.com',
    level: 1,
    exp: 0,
    nextLevelExp: 100,
    bestSpeed: 0,
    bestAccuracy: 0,
    sessions: 0,
    totalTimeMinutes: 0,
  });

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
  });

  useEffect(() => {
    setForm({ name: user.name, email: user.email });
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setUser((u) => ({
      ...u,
      name: form.name.trim() || u.name,
      email: form.email.trim() || u.email,
    }));
    setEditing(false);
  };

  const expPercent =
    user.nextLevelExp > 0
      ? Math.min(100, Math.round((user.exp / user.nextLevelExp) * 100))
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
          Профиль
        </span>
      </div>

      {/* Контент профиля */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 16,
          paddingBottom: 24,
          paddingLeft: 24,
          paddingRight: 24,
        }}
      >
        <div
          style={{
            width: '92vw',
            maxWidth: 1200,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {/* Верхняя часть: аватар + инфа + настройки */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 24,
              justifyContent: 'center',
            }}
          >
            {/* Левая карточка пользователя */}
            <div
              style={{
                flex: '0 0 260px',
                maxWidth: 320,
                background: '#212125',
                borderRadius: 16,
                boxShadow: '0 8px 26px #00000070',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 0 0, #41e8e033, transparent 55%), radial-gradient(circle at 100% 100%, #35e89426, transparent 55%)',
                  opacity: 0.8,
                  pointerEvents: 'none',
                }}
              />

              <div
                style={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  width: '100%',
                }}
              >
                {/* Аватар */}
                <div
                  style={{
                    width: 96,
                    height: 96,
                    borderRadius: '50%',
                    background:
                      'linear-gradient(135deg, #41e8e0, #35e894 65%, #5086ff)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#132d2e',
                    fontSize: 40,
                    fontWeight: 800,
                    marginBottom: 12,
                    boxShadow: '0 0 26px #0ff2ff99',
                  }}
                >
                  {user.name.trim().charAt(0).toUpperCase()}
                </div>

                {/* Имя и email */}
                <div
                  style={{
                    textAlign: 'center',
                    marginBottom: 10,
                  }}
                >
                  <div
                    style={{
                      fontSize: '1.3rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      marginBottom: 4,
                    }}
                  >
                    {user.name}
                  </div>
                  <div
                    style={{
                      fontSize: '0.95rem',
                      opacity: 0.8,
                    }}
                  >
                    {user.email}
                  </div>
                </div>

                {/* Уровень и прогресс */}
                <div style={{ width: '100%', marginTop: 12 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 4,
                    }}
                  >
                    <span style={{ fontSize: '0.95rem', opacity: 0.85 }}>
                      Уровень
                    </span>
                    <span style={{ fontWeight: 700, color: '#faf763' }}>
                      {user.level}
                    </span>
                  </div>

                  <div
                    style={{
                      position: 'relative',
                      height: 10,
                      borderRadius: 999,
                      background: '#14181b',
                      overflow: 'hidden',
                      boxShadow: 'inset 0 0 4px #00000066',
                      marginBottom: 4,
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: `${expPercent}%`,
                        borderRadius: 999,
                        background:
                          'linear-gradient(90deg, #41e8e0, #35e894, #faf763)',
                        boxShadow: '0 0 8px #41e8e0aa',
                        transition: 'width 0.25s ease-out',
                      }}
                    />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.85rem',
                      opacity: 0.8,
                    }}
                  >
                    <span>
                      Опыт: {user.exp}/{user.nextLevelExp}
                    </span>
                    <span>{expPercent}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Правая часть: настройки + быстрые показатели */}
            <div
              style={{
                flex: '1 1 340px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                minWidth: 320,
              }}
            >
              {/* Настройки профиля */}
              <div
                style={{
                  background: '#20252a',
                  borderRadius: 16,
                  boxShadow: '0 6px 20px #00000080',
                  padding: 20,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 8,
                  }}
                >
                  <h2
                    style={{
                      margin: 0,
                      fontSize: '1.2rem',
                      color: '#41e8e0',
                    }}
                  >
                    Настройки профиля
                  </h2>
                  {!editing && (
                    <button
                      type="button"
                      onClick={() => setEditing(true)}
                      style={{
                        borderRadius: 999,
                        border: '1px solid #41e8e0',
                        padding: '5px 14px',
                        background: 'transparent',
                        color: '#41e8e0',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Редактировать
                    </button>
                  )}
                </div>

                {!editing ? (
                  <div
                    style={{
                      fontSize: '0.98rem',
                      lineHeight: 1.7,
                      opacity: 0.9,
                    }}
                  >
                    <div>
                      Имя: <strong>{user.name}</strong>
                    </div>
                    <div>
                      Email: <strong>{user.email}</strong>
                    </div>
                    <div>
                      Интерфейс: <strong>Русский</strong>
                    </div>
                    <div>
                      Тема: <strong>Тёмная</strong>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSave}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                      marginTop: 4,
                    }}
                  >
                    <label
                      style={{
                        fontSize: '0.9rem',
                        opacity: 0.85,
                      }}
                    >
                      Имя
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          marginTop: 4,
                          padding: '7px 10px',
                          borderRadius: 8,
                          border: '1px solid #2d3b43',
                          background: '#181d21',
                          color: '#e0f0ff',
                          outline: 'none',
                          fontSize: '0.95rem',
                        }}
                      />
                    </label>
                    <label
                      style={{
                        fontSize: '0.9rem',
                        opacity: 0.85,
                      }}
                    >
                      Email
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          marginTop: 4,
                          padding: '7px 10px',
                          borderRadius: 8,
                          border: '1px solid #2d3b43',
                          background: '#181d21',
                          color: '#e0f0ff',
                          outline: 'none',
                          fontSize: '0.95rem',
                        }}
                      />
                    </label>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: 8,
                        marginTop: 6,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(false);
                          setForm({ name: user.name, email: user.email });
                        }}
                        style={{
                          borderRadius: 999,
                          border: '1px solid #394549',
                          padding: '6px 16px',
                          background: '#1a2024',
                          color: '#e0f0ff',
                          fontSize: '0.9rem',
                          cursor: 'pointer',
                        }}
                      >
                        Отмена
                      </button>
                      <button
                        type="submit"
                        style={{
                          borderRadius: 999,
                          border: '1px solid #35e894',
                          padding: '6px 18px',
                          background:
                            'linear-gradient(90deg, #35e894, #41e8e0)',
                          color: '#132d2e',
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          cursor: 'pointer',
                        }}
                      >
                        Сохранить
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Быстрая статистика */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 14,
                }}
              >
                <StatCard
                  label="Лучшая скорость"
                  value={`${user.bestSpeed} зн/мин`}
                  accent="#35e894"
                />
                <StatCard
                  label="Лучшая точность"
                  value={`${user.bestAccuracy}%`}
                  accent="#5086ff"
                />
                <StatCard
                  label="Сессий тренировки"
                  value={user.sessions}
                  accent="#faf763"
                />
                <StatCard
                  label="Время в тренажёрe"
                  value={`${user.totalTimeMinutes} мин`}
                  accent="#41e8e0"
                />
              </div>
            </div>
          </div>

          {/* Нижний блок: история + достижения */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 20,
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                flex: '1 1 360px',
                minWidth: 320,
                background: '#20252a',
                borderRadius: 16,
                boxShadow: '0 6px 20px #00000080',
                padding: 20,
              }}
            >
              <h2
                style={{
                  marginTop: 0,
                  marginBottom: 10,
                  fontSize: '1.2rem',
                  color: '#41e8e0',
                }}
              >
                Недавние тренировки
              </h2>
              <p
                style={{
                  marginTop: 0,
                  opacity: 0.85,
                  fontSize: '0.96rem',
                }}
              >
                Здесь можно будет показать список последних сессий с датой,
                скоростью, точностью и временем.
              </p>
            </div>

            <div
              style={{
                flex: '0 0 260px',
                maxWidth: 320,
                background: '#20252a',
                borderRadius: 16,
                boxShadow: '0 6px 20px #00000080',
                padding: 20,
              }}
            >
              <h2
                style={{
                  marginTop: 0,
                  marginBottom: 10,
                  fontSize: '1.2rem',
                  color: '#41e8e0',
                }}
              >
                Достижения
              </h2>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  fontSize: '0.96rem',
                  lineHeight: 1.7,
                }}
              >
                <li>• Первая тренировка завершена</li>
                <li>• Скорость выше 300 зн/мин</li>
                <li>• 7 дней подряд сессии</li>
                <li style={{ opacity: 0.6 }}>• Остальные ачивки скоро…</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, accent }) => (
  <div
    style={{
      flex: '1 1 160px',
      minWidth: 160,
      background: '#181d21',
      borderRadius: 14,
      padding: '12px 14px',
      boxShadow: '0 3px 12px #00000080',
      border: `1px solid ${accent}33`,
    }}
  >
    <div
      style={{
        fontSize: '0.88rem',
        opacity: 0.8,
        marginBottom: 4,
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontSize: '1.1rem',
        fontWeight: 700,
        color: accent,
      }}
    >
      {value}
    </div>
  </div>
);

export default Profile;
