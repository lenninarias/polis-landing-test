'use client'
import { motion } from "motion/react";
import Image from "next/image";
import styles from "./styles.module.scss";
import VideoBanner from "@/components/Atoms/Banner";
import { fadeUp, variant } from "@/utils/animations";

export default function HomeSection() {
  return (
      <motion.main className={styles.main}>
        <VideoBanner />
        <motion.section variants={variant} initial='initial' whileInView={'animate'} viewport={{ once: true, margin: "-100px" }} className={styles.services} >
          <motion.p variants={fadeUp}>
            Polis Analytics impulsa el uso de Tecnologías de la Información (TI) y la analítica de datos para transformar la gestión pública y privada en América Latina. Desarrollamos soluciones inteligentes que integran evidencia territorial, automatización y software a medida, para fortalecer la toma de decisiones en gobiernos, empresas y organizaciones de la sociedad civil.
          </motion.p>
          <motion.h2 variants={fadeUp} className={styles.title}>Nuestro Enfoque de Trabajo: Entendemos el Fenómeno <br/> para Transformar Territorios</motion.h2>

          <motion.div variants={variant} initial='initial' whileInView={'animate'} viewport={{ once: true, margin: "-150px" }} className={styles.display}>
            <motion.article variants={variant} initial='initial' whileInView={'animate'} viewport={{ once: true, margin: "-150px" }}>
              <motion.figure variants={fadeUp}>
                <Image src={'/images/1.png'} alt={'logo1'} fill />
              </motion.figure>
              <motion.p variants={fadeUp}>Examinamos la evolución de fenómenos sociales, económicos o territoriales para detectar patrones, tendencias y escenarios de riesgo u oportunidad. Este enfoque nos permite anticipar cambios, diseñar estrategias preventivas y optimizar decisiones públicas o empresariales basadas en evidencia.</motion.p>
            </motion.article>
            <motion.article variants={variant} initial='initial' whileInView={'animate'} viewport={{ once: true, margin: "-150px" }}>
              <motion.figure variants={fadeUp}>
                <Image src={'/images/3.png'} alt={'logo1'} fill />
              </motion.figure>
              <motion.p variants={fadeUp}>Estudiamos dinámicas locales y regionales para identificar concentraciones, flujos y brechas en el territorio. A través de mapas interactivos y herramientas de información grográfica, facilitamos la planificación estratégica y la asignación eficiente de recursos en gobiernos, empresas y organizaciones.</motion.p>
            </motion.article>
            <motion.article variants={variant} initial='initial' whileInView={'animate'} viewport={{ once: true, margin: "-150px" }}>
              <motion.figure variants={fadeUp}>
                <Image src={'/images/4.png'} alt={'logo1'} fill />
              </motion.figure>
              <motion.p variants={fadeUp}>Identificamos actores, vínculos y estructuras dentro de comunidades, sectores o cadenas de valor. Esta trazabilidad permite entender cómo circula la información, la influencia o el riesgo, ayudando a fortalecer la articulación institucional y la cooperación público-privada.</motion.p>
            </motion.article>
            <motion.article variants={variant} initial='initial' whileInView={'animate'} viewport={{ once: true, margin: "-150px" }}>
              <motion.figure variants={fadeUp}>
                <Image src={'/images/2.png'} alt={'logo1'} fill />
              </motion.figure>
              <motion.p variants={fadeUp}> Promovemos entornos más informados, innovadores y resilientes mediante soluciones tecnológicas accesibles. Acompañamos a gobiernos, empresas y comunidades en su transformación digital, impulsando la colaboración y la toma de decisiones basadas en datos.</motion.p>
            </motion.article>
          </motion.div>
        </motion.section>
      </motion.main>
  );
}
