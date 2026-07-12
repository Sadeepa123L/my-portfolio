import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Top Navigation */}
      <nav className={styles.navPill}>
        <div className={styles.navItem}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2"></path>
            <path d="M12 20v2"></path>
            <path d="m4.93 4.93 1.41 1.41"></path>
            <path d="m17.66 17.66 1.41 1.41"></path>
            <path d="M2 12h2"></path>
            <path d="M20 12h2"></path>
            <path d="m6.34 17.66-1.41 1.41"></path>
            <path d="m19.07 4.93-1.41 1.41"></path>
          </svg>
        </div>
        <div className={styles.navItem}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        </div>
        <div className={styles.divider}></div>
        <div className={styles.navItem}>about</div>
      </nav>

      {/* Main Content */}
      <main className={styles.main}>
        <Image
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Matthew"
          alt="Profile Picture"
          width={100}
          height={100}
          className={styles.profilePic}
        />
        <h2 className={styles.name}>Matthew Chudnovski</h2>
        
        <h1 className={styles.heading}>
          Full-stack
          <span className={styles.headingIcon}>
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              <polyline points="2 12 12 17 22 12"></polyline>
              <polyline points="2 17 12 22 22 17"></polyline>
            </svg>
          </span>
          marketing<br />& creative director
        </h1>
      </main>

      {/* Bottom Dock */}
      <div className={styles.dock}>
        <div className={`${styles.dockIcon} ${styles.bgYellow}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>
        </div>
        <div className={`${styles.dockIcon} ${styles.bgGreen}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
        </div>
        <div className={`${styles.dockIcon} ${styles.bgBlack}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
        </div>
        <div className={`${styles.dockIcon} ${styles.bgOrange}`}>
          <span style={{color: 'white', fontWeight: 'bold', fontSize: '1.2rem', fontFamily: 'serif'}}>Y</span>
        </div>
        <div className={`${styles.dockIcon} ${styles.bgLightBlue}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
        </div>
        <div className={`${styles.dockIcon} ${styles.bgDarkGray}`}>
          <span style={{color: '#f6d140', fontWeight: 'bold', fontSize: '1.5rem'}}>B</span>
        </div>
        <div className={`${styles.dockIcon} ${styles.bgWhite}`}>
          <span style={{color: '#e2231a', fontWeight: 'bold', fontSize: '0.7rem'}}>BBDO</span>
        </div>
        <div className={`${styles.dockIcon} ${styles.bgBlue}`}>
          <span style={{color: 'white', fontWeight: 'bold', fontSize: '1.2rem'}}>in</span>
        </div>
        <div className={`${styles.dockIcon} ${styles.bgCyan}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </div>
        <div className={`${styles.dockIcon} ${styles.bgSky}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
        </div>
      </div>
    </div>
  );
}
