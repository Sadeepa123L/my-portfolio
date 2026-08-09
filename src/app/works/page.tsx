"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import styles from "./works.module.css";

export default function WorksPage() {
  const projects = [
    {
      title: "MediConnect — Healthcare Appointment & Patient Management Platform",
      date: "2026 June - July",
      description: (
        <>
          <p>
            Designed and developed a full-stack healthcare platform enabling patients to search doctors, book appointments, and manage medical records through a secure, role-based portal.
          </p>
          <ul>
            <li>Implemented JWT-based authentication and role-based access control (RBAC).</li>
            <li>Built RESTful APIs for scheduling and patient history following clean architecture.</li>
            <li>Developed a responsive React frontend with reusable components for dashboards.</li>
          </ul>
        </>
      ),
      techStack: ["React.js", "Node.js", "Express", "MongoDB", "REST API", "JWT"],
      links: [
        {
          name: "GitHub",
          url: "https://github.com/Sadeepa123L/MediConnect.git",
          primary: false,
          icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
            </svg>
          ),
        },
        {
          name: "Live Demo",
          url: "https://medi-connect-six-delta.vercel.app/",
          primary: true,
          icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          ),
        },
      ],
    },
    {
      title: "Traveley — Full-Stack Travel Planning & Booking Platform",
      date: "2026 Jan - March",
      description: (
        <>
          <p>
            Built a full-stack travel platform (separate backend and frontend repositories) allowing users to explore destinations, plan itineraries, and manage bookings.
          </p>
          <ul>
            <li>Engineered a REST API backed by MongoDB, handling user authentication, trip data, and bookings with JWT.</li>
            <li>Developed a modern, responsive React frontend with TailwindCSS and Shadcn UI components.</li>
            <li>Structured the codebase for scalability with consistent data validation across client and server.</li>
          </ul>
        </>
      ),
      techStack: ["React.js", "Spring Boot", "MySQL", "TailwindCSS", "REST API", "JWT"],
      links: [
        {
          name: "Frontend Repo",
          url: "https://github.com/Sadeepa123L/traveley-frontend.git",
          primary: false,
          icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
            </svg>
          ),
        },
        {
          name: "Backend Repo",
          url: "https://github.com/Sadeepa123L/traveley-Backend.git",
          primary: false,
          icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
              <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
              <line x1="6" y1="6" x2="6.01" y2="6"></line>
              <line x1="6" y1="18" x2="6.01" y2="18"></line>
            </svg>
          ),
        },
      ],
    },
  ];

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        {/* Ambient background effects */}
        <div className={styles.ambientGlow1}></div>
        <div className={styles.ambientGlow2}></div>

        <div className={styles.headerSection}>
          <h1 className={styles.heading}>Selected <span className={styles.highlight}>Works</span></h1>
          <p className={styles.subHeading}>A collection of my recent projects and experiments.</p>
        </div>
        
        <div className={styles.projectsList}>
          {projects.map((project, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardContent}>
                <div className={styles.projectHeader}>
                  <h2 className={styles.projectTitle}>{project.title}</h2>
                  <span className={styles.projectDate}>{project.date}</span>
                </div>
                
                <div className={styles.projectDescription}>
                  {project.description}
                </div>

                <div className={styles.techStack}>
                  {project.techStack.map((tech, i) => (
                    <span key={i} className={styles.techPill}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={styles.links}>
                  {project.links.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.linkItem} ${link.primary ? styles.primaryLink : styles.secondaryLink}`}
                    >
                      {link.icon}
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

