import React from 'react';
import { motion } from 'framer-motion';
import styles from './Biography.module.css';
import { Shield, Globe, Music, Cpu } from 'lucide-react';

const Biography = () => {
    return (
        <section id="biography" className={`section-container ${styles.bioSection}`}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className={styles.sectionTitle}>El Hacker-Artista</h2>
                <div className={styles.titleUnderline}></div>
            </motion.div>

            <div className={styles.contentGrid}>
                <motion.div
                    className={styles.narrative}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <p className={styles.lead}>
                        La trayectoria de David Appleton desafía las convenciones arquetípicas del género urbano y alternativo.
                        Nacido en República Dominicana, forjado en la inmensidad cultural de México y proyectado hacia el mundo desde Madrid.
                    </p>
                    <p>
                        Desde sus inicios en la hotelería caribeña a sus 10 años, desarrollando una precisión rítmica orgánica anclada en la batería, hasta su dominio del R&B vocal que hoy define su identidad. Appleton es el punto donde la sensibilidad del soul colisiona con el asfalto del reggaetón y el drill.
                    </p>
                </motion.div>

                <motion.div
                    className={styles.dualityBox}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <div className={styles.iconRow}>
                        <Shield className={styles.icon} size={32} />
                        <Music className={styles.icon} size={32} />
                    </div>
                    <h3>Ciberseguridad y Arquitectura Sonora</h3>
                    <p>
                        En una industria dominada por la inmediatez, Appleton introduce la lógica del <em>Zero Trust</em> y el pensamiento sistémico de un ingeniero bancario.
                    </p>
                    <blockquote className={styles.quote}>
                        "El equilibrio entre la lógica binaria de mi profesión y la libertad creativa del estudio es lo que define la identidad de este proyecto."
                    </blockquote>
                </motion.div>
            </div>

            {/* Timeline */}
            <div className={styles.timeline}>
                {[
                    { year: '1993', event: 'Nacimiento en Santo Domingo Este, Rep. Dom.', icon: Globe },
                    { year: '2008', event: 'Inicia composición musical y estudio de percusión en México.', icon: Music },
                    { year: '2015', event: 'Profesionalización de la carrera artística.', icon: Cpu },
                    { year: '2026', event: 'Consolidación en Madrid con "El inicio del fin".', icon: Shield }
                ].map((item, index) => (
                    <motion.div
                        key={index}
                        className={styles.timelineItem}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.15 }}
                    >
                        <div className={styles.timelineDot}>
                            <item.icon size={16} />
                        </div>
                        <div className={styles.timelineContent}>
                            <span className={styles.year}>{item.year}</span>
                            <p>{item.event}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Biography;
