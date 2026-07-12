"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./page.module.css";

const TECH_STACK = [
  { name: "Spring Boot", top: "20%", left: "15%", color: "#6db33f" },
  { name: "Java", top: "30%", right: "15%", color: "#f89820" },
  { name: "React", top: "45%", left: "10%", color: "#61dafb" },
  { name: "Next.js", top: "45%", right: "10%", color: "#000000" },
  { name: "TypeScript", top: "60%", left: "15%", color: "#3178c6" },
  { name: "Node.js", top: "65%", right: "20%", color: "#339933" },
  { name: "Docker", top: "75%", left: "30%", color: "#2496ed" },
  { name: "AWS", top: "80%", right: "35%", color: "#ff9900" },
  { name: "PostgreSQL", top: "30%", left: "35%", color: "#336791" },
  { name: "Tailwind CSS", top: "25%", right: "30%", color: "#38b2ac" },
];

export default function Home() {
  const [animationState, setAnimationState] = useState<'idle' | 'entering' | 'leaving'>('idle');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleIconClick = () => {
    if (animationState !== 'idle') return;

    setAnimationState('entering');

    setTimeout(() => {
      setAnimationState('leaving');

      // Reset to idle after fade-out completes
      setTimeout(() => {
        setAnimationState('idle');
      }, 1500);
    }, 6000); // Wait 6 seconds before disappearing
  };

  return (
    <div className={styles.container}>
      {/* Floating Tech Stack */}
      {TECH_STACK.map((tech, index) => {
        let stateClass = "";
        if (animationState === 'entering') stateClass = styles.techPillEntering;
        if (animationState === 'leaving') stateClass = styles.techPillLeaving;

        return (
          <div
            key={index}
            className={`${styles.techPill} ${stateClass}`}
            style={{
              top: animationState === 'idle' ? "45%" : tech.top,
              left: animationState === 'idle' ? "50%" : tech.left,
              right: animationState === 'idle' ? undefined : tech.right,
              "--pill-color": tech.color,
              transitionDelay: animationState === 'entering' ? `${index * 0.05}s` : "0s",
            } as React.CSSProperties}
          >
            <span className={styles.techDot}></span>
            {tech.name}
          </div>
        );
      })}

      {/* Top Navigation */}
      <nav className={styles.navPill}>
        <div className={styles.navItem} onClick={toggleTheme} style={{ cursor: 'pointer' }}>
          {theme === 'light' ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
          )}
        </div>
        <div className={styles.divider}></div>
        <div className={styles.navItem}>about</div>
        <div className={styles.divider}></div>
        <div className={styles.navItem}>works</div>
        <div className={styles.divider}></div>
        <div className={styles.navItem}>contact</div>
      </nav>

      {/* Main Content */}
      <main className={styles.main}>
        <Image
          src="/profile.jpg"
          alt="Profile Picture"
          width={140}
          height={140}
          className={styles.profilePic}
        />
        <h2 className={styles.name}>Sadeepa Lakshan</h2>

        <h1 className={styles.heading}>
          Full-stack
          <span className={`${styles.headingIcon} ${animationState !== 'idle' ? styles.headingIconActive : ''}`} onClick={handleIconClick}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              <polyline points="2 12 12 17 22 12"></polyline>
              <polyline points="2 17 12 22 16 20"></polyline>
              <line x1="19" y1="18" x2="19" y2="24"></line>
              <line x1="16" y1="21" x2="22" y2="21"></line>
            </svg>
          </span>
          developer
        </h1>
      </main>

      {/* Bottom Dock */}
      <div className={styles.dock}>
        <div className={`${styles.dockIcon} ${styles.bgBlue}`} data-name="LinkedIn">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        </div>

        <div className={`${styles.dockIcon} ${styles.bgDarkGray}`} data-name="GitHub">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
        </div>

        <div className={`${styles.dockIcon} ${styles.bgSky}`} data-name="Mail">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
        </div>

        <div className={`${styles.dockIcon} ${styles.bgWhite}`} data-name="Medium">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="black">
            <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
