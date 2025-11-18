'use client'
import styles from "./Swiper.module.scss"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import Image from "next/image"

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
const list = [
    {
        image: 'slide-1.jpg',
        video: false,
        title: 'Analítica de datos y tableros de gestión.',
        text: 'Diseñamos dashboards que permiten visualizar y analizar datos territoriales, operativos y sociales. Estas herramientas integran fuentes públicas y privadas para facilitar diagnósticos, monitoreo y evaluación de políticas, mejorando la transparencia y el impacto de la gestión pública.'
    },
    {
        image: 'video.mp4',
        video:true,
        title: 'Modelos predictivos e inteligencia territorial mediante IA.',
        text: 'Aplicamos inteligencia artificial y analítica espacial para anticipar dinámicas territoriales, identificar puntos críticos y optimizar la asignación de recursos. Nuestros modelos predictivos asisten a equipos públicos y de seguridad en la planificación operativa y la gestión preventiva..'
    },
    {
        image: '3-services.png',
        video:false,
        title: 'CIMS - para la gestión integral de la seguridad.',
        text: 'Desarrollamos sistemas modulares tipo CIMS (Comprehensive Incident Management System) que integran monitoreo, registro y análisis de información en tiempo real. Estas plataformas mejoran la eficiencia operativa en seguridad pública, protección civil y emergencias, adaptándose a entornos con baja conectividad mediante arquitectura cloud y capacidades offline-first.'
    },
    {
        image: '4-services.png',
        video:false,
        title: 'Consultoría en políticas públicas y seguridad ciudadana',
        text: 'Ofrecemos consultoría técnica y estratégica para gobiernos e instituciones en el diseño, evaluación e implementación de políticas públicas. Combinamos análisis jurídico, técnico y territorial con herramientas de inteligencia de datos, aportando evidencia para la toma de decisiones en seguridad, desarrollo local y planificación social. Nuestros equipos trabajan con enfoque de derechos humanos, equidad e innovación pública.'
    },
]
export default function CustomSwiper() {
    return <Swiper
        modules={[Pagination, Navigation]}
        slidesPerView={1}
        pagination={true}
        navigation={{
            enabled: true,
        }}
    >
        {
            list.map((slide,idx) => <SwiperSlide key={idx}>
            <article className={styles.slide}>
                <figure>
                    {
                        slide.video ? <video src={`/images/${slide.image}`} muted autoPlay loop playsInline/> : <Image src={`/images/${slide.image}`} alt="image-slide" fill />
                    }
                    
                </figure>
                <div className={styles.text}>
                <h3>{slide.title}</h3>
                <p>
                    {slide.text}</p>
                    </div>
            </article>
        </SwiperSlide>)
        }
    </Swiper>

}