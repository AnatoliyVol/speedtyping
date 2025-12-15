// src/App.jsx
import React, { useState, useRef, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from 'react-router-dom';
import Profile from './assets/Profile';
import Leaderboard from './assets/Leaderboard';

// --------- Константы для сайдбара и шапки ---------
const BUTTONS = [
  { icon: '🏠', label: 'Главная', route: '/' },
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

// замер ширины текста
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

// --------- Sidebar ---------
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

// --------- Тренажёр скоропечатания с клавиатурой ---------
const texts = [
  `print("Hello, world!")`,
  `a = 2\nb = 3\nprint(a + b)`,
  `name = input("Введите имя: ")\nprint("Привет,", name)`,
  'The quick brown fox jumps over the lazy dog.',
  'Каждый охотник желает знать, где сидит фазан.',
  'Корабли ловировали ловировали, да не выловеровали',
];

const testTexts = [
  'Летний вечер медленно опускается на город теплый ветер шевелит листву деревьев и в окнах домов загорается мягкий желтый свет',
  'Зимний рассвет встречает тишиной розовый свет ложится на крыши домов а снег под ногами скрипит и переливается в холодном воздухе',
  'Осенний парк пахнет сырой землей под ногами мягко шуршат разноцветные листья и редкие прохожие неторопливо идут по аллеям',
  'Весенний дождь стучит по подоконникам на тротуарах появляются лужи а воздух наполняется свежим запахом мокрой травы и почвы',
  'Ночной поезд спешит по темной равнине в окнах мелькают редкие деревни а ровный шум колес убаюкивает усталых пассажиров',
  'Утренний город просыпается первые трамваи звенят на перекрестках в окнах загорается свет и люди спешат на работу и учебу',
  'Летний лес наполнен звуками невидимые птицы перекликаются ветер шумит в кронах а солнечные лучи пятнами лежат на тропинке',
  'Тихий двор укрыт снегом на ветках блестят ледяные кристаллы из труб поднимается пар и редкие прохожие торопятся домой',
  'Вечером на набережной люди медленно гуляют вдоль воды фонари отражаются в реке а легкий ветер приносит запах прохладной волны',
  'Маленький город засыпает огни в окнах гаснут улицы пустеют только редкие машины проезжают по дороге и дальний поезд гудит',
  'Осенний ветер гонит по площади сухие листья небо затянуто серыми тучами и одинокий прохожий прячет руки в теплые карманы',
  'В деревне рано утром петух подает голос коровы мычат во дворе над полем поднимается туман и первые лучи солнца окрашивают небо',
  'В летнем лагере дети смеются на спортивной площадке звучат команды тренера и мяч стучит о землю под кронами высоких сосен',
  'Зимой в парке слышен резкий скрип снега лыжники спокойно скользят по трассе а дети строят крепости и бросаются мягкими снежками',
  'В библиотеке стоит тишина только мягкие шаги и шорох страниц люди сосредоточенно читают и записывают важные мысли в тетради',
  'В университетском коридоре звучат голоса студенты обсуждают задания кто то спешит на лекцию а кто то ждет начала экзамена',
  'Вечером на кухне тихо кипит чайник ароматный чай наполняет комнату за окном темно а настольная лампа освещает открытую книгу',
  'В автобусе люди смотрят в окна за стеклом мелькают дома и деревья кто то слушает музыку а кто то читает книгу стоя',
  'На стадионе слышны крики болельщиков команда бежит по полю игроки передают мяч и вратарь внимательно следит за каждым движением',
  'Летняя гроза стремительно подходит небо темнеет ветер усиливается первые крупные капли падают на горячий асфальт и воздух остывает',
];

const keyboardRows = [
  [
    { en: '`', ru: 'ё', shift: 'Ё' },
    { en: '1', ru: '1', shift: '!' },
    { en: '2', ru: '2', shift: '"' },
    { en: '3', ru: '3', shift: '№' },
    { en: '4', ru: '4', shift: ';' },
    { en: '5', ru: '5', shift: '%' },
    { en: '6', ru: '6', shift: ':' },
    { en: '7', ru: '7', shift: '?' },
    { en: '8', ru: '8', shift: '*' },
    { en: '9', ru: '9', shift: '(' },
    { en: '0', ru: '0', shift: ')' },
    { en: '-', ru: '-', shift: '_' },
    { en: '=', ru: '=', shift: '+' },
  ],
  [
    { en: 'q', ru: 'й' },
    { en: 'w', ru: 'ц' },
    { en: 'e', ru: 'у' },
    { en: 'r', ru: 'к' },
    { en: 't', ru: 'е' },
    { en: 'y', ru: 'н' },
    { en: 'u', ru: 'г' },
    { en: 'i', ru: 'ш' },
    { en: 'o', ru: 'щ' },
    { en: 'p', ru: 'з' },
    { en: '[', ru: 'х' },
    { en: ']', ru: 'ъ' },
  ],
  [
    { en: 'a', ru: 'ф' },
    { en: 's', ru: 'ы' },
    { en: 'd', ru: 'в' },
    { en: 'f', ru: 'а' },
    { en: 'g', ru: 'п' },
    { en: 'h', ru: 'р' },
    { en: 'j', ru: 'о' },
    { en: 'k', ru: 'л' },
    { en: 'l', ru: 'д' },
    { en: ';', ru: 'ж' },
    { en: "'", ru: 'э' },
  ],
  [
    { en: 'Shift', ru: 'Shift' },
    { en: 'z', ru: 'я' },
    { en: 'x', ru: 'ч' },
    { en: 'c', ru: 'с' },
    { en: 'v', ru: 'м' },
    { en: 'b', ru: 'и' },
    { en: 'n', ru: 'т' },
    { en: 'm', ru: 'ь' },
    { en: ',', ru: 'б' },
    { en: '.', ru: 'ю' },
  ],
  [{ en: ' ', ru: ' ' }],
];

function isCode(idx) {
  return idx < 3;
}

const TypingTrainer = () => {
  const [selectIdx, setSelectIdx] = useState(0);
  const [pos, setPos] = useState(0);
  const [errors, setErrors] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [finished, setFinished] = useState(false);
  const [flashMap, setFlashMap] = useState({});
  const [isSpeedTest, setIsSpeedTest] = useState(false);
  const [speedFlash, setSpeedFlash] = useState(null);
  const [finalSpeed, setFinalSpeed] = useState(0); // единая скорость
  const areaRef = useRef(null);

  const allTexts = [...texts, ...testTexts];
  const text = allTexts[selectIdx] || texts[0];
  const codeMode = isCode(selectIdx);

  useEffect(() => {
    if (!codeMode && !finished) {
      const area = areaRef.current;
      const act = document.getElementById('char-' + pos);
      if (!act || !area) return;
      const areaRect = area.getBoundingClientRect();
      const actRect = act.getBoundingClientRect();
      const areaCenterX = areaRect.left + areaRect.width / 2;
      const actCenterX = actRect.left + actRect.width / 2;
      const areaCenterY = areaRect.top + areaRect.height / 2;
      const actCenterY = actRect.top + actRect.height / 2;
      const shiftX = areaCenterX - actCenterX;
      const shiftY = areaCenterY - actCenterY;
      area.style.transform = `translate(${shiftX}px,${shiftY}px)`;
    } else if (areaRef.current) {
      areaRef.current.style.transform = 'none';
    }
  }, [pos, selectIdx, codeMode, finished]);

  const reset = idx => {
    setSelectIdx(idx);
    setPos(0);
    setErrors(0);
    setStartTime(null);
    setFinished(false);
    setFlashMap({});
    setIsSpeedTest(false);
    setSpeedFlash(null);
    setFinalSpeed(0);
    if (areaRef.current) areaRef.current.focus();
  };

  const startSpeedTest = () => {
    const randomOffset = Math.floor(Math.random() * testTexts.length);
    const hiddenIndex = texts.length + randomOffset;
    setSelectIdx(hiddenIndex);
    setPos(0);
    setErrors(0);
    setStartTime(null);
    setFinished(false);
    setFlashMap({});
    setIsSpeedTest(true);
    setSpeedFlash(null);
    setFinalSpeed(0);
    if (areaRef.current) areaRef.current.focus();
  };

  const flashChar = (i, color) => {
    setFlashMap(f => ({ ...f, [i]: color }));
    setTimeout(() => {
      setFlashMap(f => ({ ...f, [i]: undefined }));
    }, 90);
  };

  const handleKeyDown = e => {
    if (finished) return;
    let pressed = e.key;
    if (text[pos] === '\n' && pressed === 'Enter') {
      e.preventDefault();
      flashChar(pos, 'green');
      setTimeout(() => setPos(p => p + 1), 10);
      if (pos + 1 >= text.length) doFinish(pos + 1);
      return;
    }
    if (codeMode && pressed === 'Tab') {
      e.preventDefault();
      if (text[pos] === '\t') {
        flashChar(pos, 'green');
        setTimeout(() => setPos(p => p + 1), 10);
        if (pos + 1 >= text.length) doFinish(pos + 1);
        return;
      }
      let allSpaces = true;
      for (let k = 0; k < 3; ++k) {
        if (pos + k >= text.length || text[pos + k] !== ' ') allSpaces = false;
      }
      if (allSpaces) {
        for (let k = 0; k < 3; ++k) flashChar(pos + k, 'green');
        setTimeout(() => setPos(p => p + 3), 10);
        if (pos + 3 >= text.length) doFinish(pos + 3);
      }
      return;
    }
    if (startTime === null && pressed.length === 1) setStartTime(Date.now());
    if (pressed === text[pos]) {
      flashChar(pos, 'green');
      setTimeout(() => setPos(p => p + 1), 10);
      if (pos + 1 >= text.length) doFinish(pos + 1);
    } else if (pressed.length === 1) {
      flashChar(pos, 'red');
      setErrors(e => e + 1);
    }
  };

  // единый расчёт скорости
  const doFinish = finalPos => {
    const endPos = finalPos ?? pos;
    const endTime = Date.now();
    let computedSpeed = 0;

    if (startTime) {
      const elapsedSec = (endTime - startTime) / 1000;
      computedSpeed =
        elapsedSec > 0 ? Math.round((endPos / elapsedSec) * 60) : 0;
    }

    setFinalSpeed(computedSpeed); // одна скорость для всех мест [web:73][web:75]

    if (isSpeedTest) {
      setSpeedFlash(computedSpeed);
      setTimeout(() => {
        setSpeedFlash(null);
        setFinished(true);
        setIsSpeedTest(false);
      }, 2000);
    } else {
      setFinished(true);
    }
  };

  const renderChar = (ch, i) => {
    let displayCh = ch;
    if (ch === '\n') displayCh = <br />;
    else if (ch === ' ') displayCh = '\u00A0';
    else if (ch === '\t') displayCh = '\u00A0\u00A0\u00A0';
    let colorClass = '';
    if (flashMap[i] === 'red') colorClass = ' flash-red';
    if (flashMap[i] === 'green') colorClass = ' flash-green';
    let baseClass = 'char';
    if (i < pos) baseClass += ' done';
    if (i === pos && !finished) baseClass += ' active';
    return (
      <span className={baseClass + colorClass} key={i} id={'char-' + i}>
        {displayCh}
      </span>
    );
  };

  let elapsed = startTime
    ? ((finished ? Date.now() : performance.now()) - startTime) / 1000
    : 0;

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .char { color: #ccc; padding: 0 1.5px; position: relative; border-radius: 6px; transition: box-shadow 0.17s, background 0.15s; z-index: 1; background: none; }
      .char.active { border-bottom: 2px solid #18f1e6; color: #fff; background: #222f2e; }
      .char.done { color: #35e894 !important; background: none; }
      .char.flash-red { box-shadow: 0 0 15px 6px #ff434383; animation: flash-red .09s 1; }
      @keyframes flash-red { 10% { box-shadow: 0 0 19px 8px #ff000085; background: #3d1616; } 80% { box-shadow: 0 0 15px 6px #ff434383; } 100% { box-shadow: none; background: none; } }
      .char.flash-green { box-shadow: 0 0 15px 6px #19ff4190; animation: flash-green .09s 1; }
      @keyframes flash-green { 10% { box-shadow: 0 0 19px 8px #2dff7caa; background: #193d22; } 80% { box-shadow: 0 0 15px 6px #19ff4190; } 100% { box-shadow: none; background: none; } }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);
  useEffect(() => {
    areaRef.current && areaRef.current.focus();
  }, [selectIdx]);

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
      {/* Плавный бирюзовый занавес с результатом */}
      {speedFlash !== null && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            pointerEvents: 'none',
            background: 'rgba(0,0,0,0.25)',
            overflow: 'hidden',
          }}
        >
          <style>{`
            @keyframes curtainMove {
              0% {
                transform: translateY(100%);
              }
              40% {
                transform: translateY(0%);
              }
              60% {
                transform: translateY(0%);
              }
              100% {
                transform: translateY(-100%);
              }
            }
          `}</style>

          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(135deg, rgba(65,232,224,0.96), rgba(39,176,172,0.96))',
              animation: 'curtainMove 2s ease-in-out forwards',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                textAlign: 'center',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  fontSize: 'clamp(4rem, 12vw, 11rem)',
                  fontWeight: 900,
                  color: '#132d2e',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  textShadow: '0 0 30px rgba(255,255,255,0.85)',
                  marginBottom: '1.8rem',
                }}
              >
                {speedFlash} зн/мин
              </div>
              <div
                style={{
                  fontSize: '1.8rem',
                  color: '#123434',
                  fontWeight: 700,
                }}
              >
                Проверка скорости завершена
              </div>
            </div>
          </div>
        </div>
      )}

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
          Тренажёр
        </span>
      </div>

      {/* Основной блок */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 16,
          paddingBottom: 24,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: '92vw',
            maxWidth: '1600px',
            minHeight: '560px',
            justifyContent: 'center',
            alignItems: 'stretch',
          }}
        >
          {/* Блок печатания */}
          <div
            style={{
              background: '#212125',
              borderRadius: '22px 0 0 22px',
              boxShadow: '0 8px 36px #1abc9c33',
              padding: '36px 30px 30px 30px',
              width: '50%',
              minWidth: 360,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-start',
              zIndex: 2,
            }}
          >
            <div
              style={{
                fontSize: '2.1em',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#41e8e0',
                margin: '0 0 28px 0',
                textAlign: 'center',
              }}
            >
              Скоропечатание
            </div>
            <label htmlFor="text-select">Выберите пример:</label>
            <br />
            <select
              id="text-select"
              style={{
                padding: '7px 20px',
                margin: '9px 0 12px 0',
                borderRadius: 11,
                background: '#181e22',
                color: '#35e4c6',
                fontWeight: 600,
                fontSize: '1.01em',
                border: '2px solid #25877a',
                width: '80%',
                maxWidth: 330,
              }}
              value={selectIdx >= texts.length ? 0 : selectIdx}
              onChange={e => reset(Number(e.target.value))}
            >
              {texts.map((txt, i) => (
                <option key={i} value={i}>
                  {txt.split('\n')[0].slice(0, 24)}
                </option>
              ))}
            </select>

            <button
              style={{
                marginBottom: 22,
                borderRadius: 9,
                border: '2px solid #0dc5b8',
                padding: '6px 20px',
                background: '#11191a',
                color: '#41e8e0',
                fontWeight: 600,
                fontSize: '0.98em',
                cursor: 'pointer',
              }}
              onClick={startSpeedTest}
            >
              Проверить скорость
            </button>

            <div
              style={{
                width: '100%',
                maxWidth: 610,
                minHeight: '7em',
                height: '12em',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'center',
                marginBottom: 16,
                background: '#19191c',
                borderRadius: 10,
                boxShadow: '0 1px 16px #12496415',
                overflow: 'auto',
              }}
            >
              <div
                ref={areaRef}
                style={{
                  whiteSpace: 'pre',
                  minWidth: 320,
                  display: 'inline-block',
                  fontSize: '1.13em',
                  fontFamily: `'Fira Mono', 'Consolas', 'Menlo', monospace`,
                  userSelect: 'none',
                  cursor: 'pointer',
                  position: 'relative',
                  padding: '18px 24px',
                  lineHeight: '2em',
                  color: '#e0e7ef',
                  outline: 'none',
                  transition:
                    'transform 0.19s cubic-bezier(.79,.28,.06,.93)',
                  textAlign: codeMode ? 'left' : 'center',
                }}
                className={
                  'text-area ' + (codeMode ? 'code-mode' : 'normal-mode')
                }
                tabIndex={0}
                onKeyDown={handleKeyDown}
              >
                {Array.from(text).map((ch, i) => renderChar(ch, i))}
              </div>
            </div>

            {/* Виртуальная клавиатура */}
            <div style={{ marginTop: 10, width: '100%', maxWidth: 610 }}>
              {keyboardRows.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: 6,
                    marginLeft:
                      rowIndex === 1
                        ? 12
                        : rowIndex === 2
                        ? 26
                        : rowIndex === 3
                        ? 40
                        : 0,
                  }}
                >
                  {row.map((keyObj, keyIndex) => {
                    const isSpace = keyObj.en === ' ';
                    const isShiftKey = keyObj.en === 'Shift';

                    const getKeyToHighlight = ch => {
                      if (!ch) return { key: null, needShift: false };
                      if (ch === '\n' || ch === '\t')
                        return { key: null, needShift: false };
                      if (ch === ' ') {
                        const spaceKey = keyboardRows
                          .flat()
                          .find(k => k.en === ' ');
                        return { key: spaceKey || null, needShift: false };
                      }
                      const lower = ch.toLowerCase();
                      for (const row of keyboardRows) {
                        for (const key of row) {
                          if (!key.en) continue;
                          if (
                            key.en.toLowerCase() === lower ||
                            (key.ru && key.ru.toLowerCase() === lower)
                          ) {
                            return { key, needShift: false };
                          }
                        }
                      }
                      for (const row of keyboardRows) {
                        for (const key of row) {
                          if (key.shift && key.shift === ch) {
                            return { key, needShift: true };
                          }
                        }
                      }
                      return { key: null, needShift: false };
                    };

                    const { key: currentKey, needShift } =
                      getKeyToHighlight(text[pos]);
                    const isCurrentKey =
                      currentKey &&
                      currentKey.en === keyObj.en &&
                      currentKey.ru === keyObj.ru;
                    const active = isCurrentKey || (isShiftKey && needShift);

                    return (
                      <div
                        key={keyIndex}
                        style={{
                          minWidth: isSpace ? 140 : isShiftKey ? 70 : 36,
                          height: 40,
                          padding: '4px 4px',
                          margin: '0 3px',
                          borderRadius: 6,
                          position: 'relative',
                          background: active ? '#41e8e0' : '#1b2227',
                          color: active ? '#132d2e' : '#e0f0ff',
                          boxShadow: active
                            ? '0 0 10px #41e8e0aa'
                            : '0 0 4px #0006',
                          transition:
                            'background 0.12s, color 0.12s, box-shadow 0.12s',
                        }}
                      >
                        {isShiftKey ? (
                          <div
                            style={{
                              fontSize: 13,
                              fontWeight: 600,
                              textAlign: 'center',
                              lineHeight: '32px',
                            }}
                          >
                            Shift
                          </div>
                        ) : (
                          <>
                            <div
                              style={{
                                fontSize: isSpace ? 13 : 16,
                                fontWeight: 600,
                                textAlign: 'center',
                                lineHeight: isSpace ? '32px' : '20px',
                              }}
                            >
                              {isSpace ? 'SPACE' : keyObj.en.toUpperCase()}
                            </div>
                            {!isSpace && (
                              <div
                                style={{
                                  position: 'absolute',
                                  right: 4,
                                  bottom: 2,
                                  fontSize: 11,
                                  opacity: 0.8,
                                }}
                              >
                                {keyObj.ru}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <button
              style={{
                display: finished ? '' : 'none',
                borderRadius: 9,
                border: '2px solid #0dc5b8',
                padding: '8px 28px',
                background: '#11191a',
                color: '#41e8e0',
                fontWeight: 600,
                letterSpacing: '1.6px',
                fontSize: '1.05em',
                marginTop: 12,
                cursor: 'pointer',
                transition:
                  'background .14s, color .13s, border-color .13s',
              }}
              onClick={() => reset(selectIdx)}
            >
              Ещё раз
            </button>
          </div>

          {/* Правая область — статистика */}
          <div
            style={{
              background: '#242e33',
              borderRadius: '0 22px 22px 0',
              boxShadow: '0 8px 36px #14424cb1',
              padding: '36px 26px',
              width: '12.5%',
              minWidth: '180px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'flex-start',
              zIndex: 1,
            }}
          >
            <div
              style={{
                fontWeight: 700,
                fontSize: '1.4em',
                color: '#41e8e0',
                marginBottom: '10px',
              }}
            >
              Статистика печати
            </div>
            <div
              style={{
                color: '#eafaf7',
                fontSize: '1.1em',
                lineHeight: '1.7em',
              }}
            >
              <div>
                <span style={{ color: '#35e894' }}>Скорость:&nbsp;</span>
                {finalSpeed} зн/мин
              </div>
              <div>
                <span style={{ color: '#ff7878' }}>Ошибок:&nbsp;</span>
                {errors}
              </div>
              <div>
                <span style={{ color: '#faf763' }}>Время:&nbsp;</span>
                {elapsed > 0 && elapsed < 600 ? elapsed.toFixed(1) : '0.0'} сек
              </div>
              <div>
                <span style={{ color: '#5086ff' }}>
                  Символов напечатано:&nbsp;
                </span>
                {pos}
              </div>
              <div>
                <span style={{ color: '#c345fa' }}>Текущий режим:&nbsp;</span>
                {codeMode ? 'Код / Python' : 'Обычный'}
              </div>
              {finished && (
                <div
                  style={{
                    marginTop: 12,
                    padding: '10px 16px',
                    borderRadius: 10,
                    background: '#203d39',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '1.14em',
                  }}
                >
                  <span style={{ color: '#41e8e0' }}>✔️ Завершено!</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --------- App с роутами ---------
function App() {
  return (
    <Router>
      <Sidebar />
      <Routes>
        <Route path="/" element={<TypingTrainer />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </Router>
  );
}

export default App;
