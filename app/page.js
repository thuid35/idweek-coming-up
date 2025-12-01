import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Background Image - Full Screen */}
      <div className={styles.backgroundContainer}>
        <Image
          src="/backwall.png"
          alt="Background"
          fill
          className={styles.backgroundImage}
          priority
          draggable={false}
        />
      </div>
      {/* Logo Container - Top Center */}
      <div className={styles.logoWrapper}>
        <div className={styles.logoContainer}>
          <Image
            src="/35logowhite.png"
            alt="Logo"
            fill
            className={styles.logoImage}
            priority
            draggable={false}
          />
        </div>
      </div>

      {/* Center Content */}
      <div className={styles.contentWrapper}>
        <h1 className={styles.title}>2025工設週 敬請期待</h1>
        <a 
          href="https://www.instagram.com/thuid_35th/" 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.button}
        >
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
          關注 IG 動態
        </a>
      </div>
    </main>
  );
}
