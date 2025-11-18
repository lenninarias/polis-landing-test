'use client'
import styles from "./Banner.module.scss";
import { motion } from "motion/react";
import { fadeUp, variant } from "@/utils/animations";

export default function VideoBanner() {
    return (
        <motion.section
            variants={variant}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className={styles.banner_container}
        >
            <video
                autoPlay
                loop
                muted
                playsInline
                className={styles.video_background}
                src="/images/video-background.mp4"
            />

            <motion.p variants={fadeUp} className={styles.light_white}>
                Bienvenidos a Polis Analytics
            </motion.p>

            <motion.p variants={fadeUp} className={styles.light_green}>
                Datos que transforman.
            </motion.p>

        </motion.section>
    );
}
