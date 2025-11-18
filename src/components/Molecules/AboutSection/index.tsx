'use client'
import { motion } from "motion/react";
import { variant, fadeUp } from "@/utils/animations";
import styles from "./styles.module.scss";
import CustomSwiper from "@/components/Molecules/AboutSwiper";
export default function AboutUsSection() {
    return (<motion.main variants={variant} initial='initial' whileInView={'animate'} viewport={{once: true}} className={styles.page}>
        <motion.h2 variants={fadeUp}>¿Qué nos motiva?</motion.h2>
        <motion.p variants={fadeUp}>
             En Polis Analytics creemos que los datos y la tecnología pueden transformar la manera en que se gestionan los territorios, las organizaciones y las políticas públicas. Reduciendo las brechas de información y fortalecer las capacidades locales para que tanto gobiernos como empresas puedan tomar decisiones basadas en evidencia.

            <br /><br />
            Apostamos a la inteligencia territorial y la transformación digital como herramientas para construir comunidades más conectadas, instituciones más eficientes y un desarrollo más equilibrado en América Latina. Con tecnología accesible y una mirada interdisciplinaria, buscamos generar soluciones sostenibles, centradas en las personas y el territorio.        </motion.p>
        <motion.section variants={variant} initial='initial' whileInView={'animate'} viewport={{once: true, margin: '-100px'}} className={styles.mission}>
            <motion.p variants={variant}>
                <motion.strong variants={fadeUp}>Misión:</motion.strong> Impulsar la analítica aplicada y la inteligencia territorial en América Latina mediante el desarrollo de soluciones tecnológicas accesibles y consultorías especializadas que mejoren la gestión pública, fortalezcan la planificación institucional y potencien la competitividad del sector privado. 
            </motion.p>
            <motion.p variants={variant}>
                <motion.strong variants={fadeUp}>Visión:</motion.strong> Consolidar un ecosistema regional de tecnología y conocimiento que promueva el uso de los datos para mejorar la gestión pública y privada. Aspiramos a ser un vínculo entre inteligencia territorial y transformación digital, articulando actores públicos y privados para construir instituciones más conectadas, transparentes y resilientes. 
            </motion.p>
        </motion.section>

        <motion.section variants={variant} initial='initial' whileInView={'animate'} viewport={{once: true, margin:'-50px'}} className={styles.team}>
            <motion.h3 variants={fadeUp}>Nuestro equipo</motion.h3>
            <CustomSwiper />
        </motion.section>
        
    </motion.main>)
}