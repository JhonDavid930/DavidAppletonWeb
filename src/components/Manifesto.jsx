import React from 'react';
import { motion } from 'framer-motion';
import styles from './Manifesto.module.css';

const Manifesto = () => {
    return (
        <section id="manifesto" className={`section-container ${styles.manifestoSection}`}>
            <motion.div
                className={styles.contentWrap}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
            >
                <div className={styles.quoteMark}>"</div>

                <h2 className={styles.manifestoTitle}>
                    La música es más que un negocio, más que una industria y más que un sello disquero.
                </h2>

                <div className={styles.manifestoBody}>
                    <p>
                        Rechazo la mercantilización absoluta del arte. Concibo mis composiciones como una arquitectura de contención psicológica, un rincón donde cada persona se refugia para expresar sus sentimientos.
                    </p>
                    <p>
                        La vida nos enseña que no siempre lo que creemos o hacemos es el camino que debemos seguir hasta el fin de nuestros días; también debemos ser capaces de evolucionar, adaptarnos y crecer. El fin no siempre significa el final de algo, sino también un inicio. Por eso este álbum: <strong>El inicio del fin</strong>.
                    </p>
                </div>

                <div className={styles.signature}>
                    <span className={styles.name}>David Appleton</span>
                    <span className={styles.role}>Artista & Ingeniero</span>
                </div>
            </motion.div>
        </section>
    );
};

export default Manifesto;
