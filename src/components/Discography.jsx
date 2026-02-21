import React from 'react';
import { motion } from 'framer-motion';
import styles from './Discography.module.css';
import { Play } from 'lucide-react';

const Discography = () => {
    const albums = [
        {
            title: "El inicio del fin",
            year: "2026",
            coverColor: "linear-gradient(45deg, #000, #bf6d00)",
            highlight: true,
            description: "Álbum conceptual de 8 pistas que fusiona Drill, Afrobeat, Reparto Cubano y Reggaetón.",
            link: "https://music.apple.com/us/album/el-inicio-del-fin/1865056522"
        },
        {
            title: "ESSENCE",
            year: "2022",
            coverColor: "linear-gradient(45deg, #111, #333)",
            highlight: false,
            description: "Refinamiento absoluto del R&B romántico de alta fidelidad.",
            link: "https://music.apple.com/us/album/essence/1831237053"
        },
        {
            title: "IV Años",
            year: "2021",
            coverColor: "linear-gradient(45deg, #1a1a1a, #000)",
            highlight: false,
            description: "Cuarto proyecto celebrando los hitos tempranos de profesionalización.",
            link: "#"
        },
        {
            title: "Opinion",
            year: "2020",
            coverColor: "linear-gradient(45deg, #222, #050505)",
            highlight: false,
            description: "Ética de trabajo independiente en un contexto global transformador.",
            link: "#"
        }
    ];

    const singles = ["BAJO LA LUNA (2026)", "DIME (2025)", "LA VIDA ES UNA (2025)", "EL AMANTE (2024)", "BILINGÜE (2023)", "MUJER (2023)"];

    return (
        <section id="music" className={`section-container ${styles.discoSection}`}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className={styles.sectionTitle}>Archivos Sonoros</h2>
                <div className={styles.titleUnderline}></div>
            </motion.div>

            <div className={styles.albumGrid}>
                {albums.map((album, index) => (
                    <motion.div
                        key={index}
                        className={`${styles.albumCard} ${album.highlight ? styles.highlighted : ''}`}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <div className={styles.coverPlaceholder} style={{ background: album.coverColor }}>
                            <div className={styles.playOverlay}>
                                <Play size={48} fill="currentColor" />
                            </div>
                        </div>
                        <div className={styles.albumInfo}>
                            <span className={styles.albumYear}>{album.year}</span>
                            <h3 className={styles.albumTitle}>{album.title}</h3>
                            <p className={styles.albumDesc}>{album.description}</p>
                            <a href={album.link} target="_blank" rel="noopener noreferrer" className={styles.listenLink}>
                                Escuchar en Apple Music →
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>

            <motion.div
                className={styles.singlesMarquee}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <div className={styles.marqueeTrack}>
                    {singles.map((single, i) => (
                        <span key={i} className={styles.singleItem}>• {single} </span>
                    ))}
                    {singles.map((single, i) => (
                        <span key={i + 'clone'} className={styles.singleItem}>• {single} </span>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Discography;
