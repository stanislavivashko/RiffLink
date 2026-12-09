import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Button from './ReButton';
import styles from './Hero.module.css';

export default function Hero() {
  const navigate = useNavigate();
  const [isExpanded , setIsExpanded] = useState(false)
  {/*const [isFaq, setIsFaq]= useState(false)*/}
  return (
    <div className={styles.heroWrapper}>
      <section className={styles.heroMain}>
        <div className={styles.badge}>🎸 Платформа №1 для сесійних музикантів</div>
        
        <h1 className={styles.title}>
          Живий звук та професійні гітарні рифи для твоїх треків
        </h1>
        <p className={styles.subtitle}>
          {isExpanded ? (
            'Шукаєш потужний соло-запил у Drop C чи атмосферний акустичний перебір? Обирай сесійного гітариста та отримуй готові WAV і DI-доріжки за лічені дні.'
          ) : (
            'Шукаєш потужний соло-запил у Drop C чи атмосферний акустичний перебір?...'
          )}
        </p>

        {/* Кнопка розгортання/згортання */}
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#a78bfa',
            cursor: 'pointer',
            fontWeight: 600,
            marginBottom: '20px'
          }}
        >
          {isExpanded ? '▲ Згорнути' : '▼ Читати далі'}
        </button>

        <div className={styles.actions}>
          <Button variant="def" onClick={() => navigate('/catalog')}>
            Переглянути каталог
          </Button>
          <button className={styles.secondaryBtn} onClick={() => navigate('/order')}>
            Оформити замовлення
          </button>
        </div>


        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statNum}>50+</span>
            <span className={styles.statLabel}>Сесійних гітаристів</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>350+</span>
            <span className={styles.statLabel}>Записаних треків</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>24 год</span>
            <span className={styles.statLabel}>Середній термін виконання</span>
          </div>
        </div>
      </section>

 
      <section className={styles.features}>
        <h2 className={styles.sectionTitle}>Чому обирають RiffLink?</h2>
        
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.iconBox}>🎛️</div>
            <h3>Студійна якість & DI-треки</h3>
            <p>Отримуй сирі DI-доріжки для власного реампінгу або готові оброблені стеми (WAV 24-bit / 48kHz).</p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.iconBox}>🎼</div>
            <h3>Будь-які строї та жанри</h3>
            <p>Від класичного Standard E для інді-року до екстремальних Drop A чи Drop F для сучасного дезкору.</p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.iconBox}>⚡</div>
            <h3>Прямий зв'язок</h3>
            <p>Обговорюй референси, BPM, детальне звучання комбіка та правки напряму з гітаристом.</p>
          </div>
        </div>
      </section>


      <section className={styles.steps}>
        <h2 className={styles.sectionTitle}>Як це працює</h2>
        
        <div className={styles.stepsGrid}>
          <div className={styles.stepCard}>
            <span className={styles.stepNum}>01</span>
            <h3>Обери гітариста</h3>
            <p>Фільтруй за жанром, строєм гітари або містом у нашому каталозі.</p>
          </div>

          <div className={styles.stepCard}>
            <span className={styles.stepNum}>02</span>
            <h3>Опиши завдання</h3>
            <p>Вкажи темп (BPM), завантаж демку та описання бажаного звучання.</p>
          </div>

          <div className={styles.stepCard}>
            <span className={styles.stepNum}>03</span>
            <h3>Отримай доріжки</h3>
            <p>Забирай професійно записані партії та впроваджуй у свій реліз.</p>
          </div>
        </div>
      </section>
        {/*
          <p>Як я отримаю готові доріжки?</p>
          <button onClick={() => setIsFaq((prev) => !prev)}>
            {
              isFaq ? "-" : "+"
            }
          </button>
          {isFaq && <p> ЄЄЄЄЄЄЄЄЄЄЄЄ</p>}
        */}
      <section className={styles.cta}>
        <h2 className={styles.ctaTitle}>Готовий оживити свою музику?</h2>
        <p className={styles.ctaSubtitle}>Обирай виконавця та замовляй перші рифи вже сьогодні.</p>
        <Button variant="def" onClick={() => navigate('/catalog')}>
          Перейти в каталог →
        </Button>
      </section>
    </div>
  );
}