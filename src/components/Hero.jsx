import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.heroSection}>
            <div className={styles.overlay}></div>

            <video
                className={styles.backgroundVideo}
                autoPlay
                muted
                loop
                playsInline
            >
                <source src="https://cdn.pixabay.com/video/2021/08/04/83894-584737920_large.mp4" type="video/mp4" />
            </video>

            <div className={styles.content}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                >
                    <span className={styles.tagline}>EL INICIO DEL FIN</span>
                    <h1 className={styles.title}>David Appleton</h1>
                    <h2 className={styles.subtitle}>
                        R&B Contemporáneo.<br />
                        De la lógica binaria a la libertad creativa.
                    </h2>

                    <div className={styles.actions}>
                        <a
                            href="https://music.apple.com/us/album/el-inicio-del-fin/1865056522"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.primaryBtn}
                        >
                            Escuchar Álbum 2026
                        </a>
                        <a href="#manifesto" className={styles.secondaryBtn}>
                            Descubrir el Manifiesto
                        </a>
                    </div>
                </motion.div>
            </div>

            <motion.div
                className={styles.scrollIndicator}
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
            >
                <span className={styles.scrollLine}></span>
            </motion.div>
        </section>
    );
};

export default Hero;
