import React from 'react';
import { motion } from 'framer-motion';
import styles from './VideoPortal.module.css';
import { ExternalLink } from 'lucide-react';

const VideoPortal = () => {
    const videos = [
        {
            title: "MUJER (Video Oficial)",
            views: "1.1M+",
            id: "PxvbgAlw-PM",
            type: "Official"
        },
        {
            title: "BILINGÜE (Video Oficial)",
            views: "1M+",
            id: "qDVU8k2XDD0",
            type: "Official"
        },
        {
            title: "DIME (Visualizer)",
            views: "502k+",
            id: "jvd2AjtFpO4",
            type: "Visualizer"
        }
    ];

    return (
        <section id="videos" className={`section-container ${styles.videoSection}`}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className={styles.sectionTitle}>Portal Audiovisual</h2>
                <div className={styles.titleUnderline}></div>
            </motion.div>

            <div className={styles.videoGrid}>
                {videos.map((vid, index) => (
                    <motion.div
                        key={index}
                        className={`${styles.videoCard} ${index === 0 ? styles.featured : ''}`}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.15 }}
                    >
                        <div className={styles.iframeWrapper}>
                            {/* placeholder iframe until we get real ones. Using unlisted params to look cleaner */}
                            <iframe
                                src={`https://www.youtube.com/embed/${vid.id}?controls=1&rel=0&showinfo=0`}
                                title={vid.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                        <div className={styles.videoMeta}>
                            <div className={styles.videoHeader}>
                                <span className={styles.badge}>{vid.type}</span>
                                <span className={styles.views}>{vid.views} Views</span>
                            </div>
                            <h3 className={styles.videoTitle}>{vid.title}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            <motion.div
                className={styles.youtubeCta}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <p>Explora más de 130 vídeos, directos y visualizers.</p>
                <a href="https://www.youtube.com/c/DavidAppleton/videos" target="_blank" rel="noopener noreferrer" className={styles.ytLink}>
                    Visitar Canal Oficial <ExternalLink size={18} />
                </a>
            </motion.div>
        </section>
    );
};

export default VideoPortal;
