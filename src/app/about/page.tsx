"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import TypewriterText from "@/components/TypewriterText";
import styles from "./about.module.css";
import Link from "next/link";

export default function AboutPage() {
  const [skipAnimation, setSkipAnimation] = useState(false);

  useEffect(() => {
    const handleSkip = () => setSkipAnimation(true);
    window.addEventListener("click", handleSkip);
    window.addEventListener("keydown", handleSkip);
    return () => {
      window.removeEventListener("click", handleSkip);
      window.removeEventListener("keydown", handleSkip);
    };
  }, []);

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <div className={styles.greeting}>
          <TypewriterText text="Hi there 👋 ʕ•ᴥ•ʔ" speed={30} />
        </div>
        <div className={styles.paragraph}>
          <TypewriterText 
            text="I'm Sadeepa Lakshan, an undergraduate Software Engineering student at IJSE and a passionate Full-Stack Developer. I specialize in building end-to-end web and mobile applications using the Java/Spring Boot and MERN ecosystems." 
            speed={15} 
          />
          <br /><br />
          <TypewriterText 
            text="My expertise lies in designing secure, scalable REST APIs and delivering responsive, production-quality user interfaces with React and Next.js. I love exploring new technologies and leveraging AI-assisted development tools to accelerate delivery without compromising on clean code. I'm always seeking opportunities to apply my problem-solving skills to real-world engineering challenges." 
            speed={15} 
          />
        </div>
        
        <div className={`${styles.links} ${skipAnimation ? styles.showLinksInstantly : ''}`}>
          <a href="https://github.com/Sadeepa123L" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
            </svg>
            Github
          </a>
          <a href="https://www.linkedin.com/in/sadeepa-lakshan-6b35892b6" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
            LinkedIn
          </a>
          <a href="mailto:as.lakshna03@gmail.com" className={styles.linkItem}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            Email
          </a>
        </div>
      </div>
    </>
  );
}
