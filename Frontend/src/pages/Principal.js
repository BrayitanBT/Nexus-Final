import React, { useEffect } from 'react'
import Header from '../components/Header';
import GamePromo from '../components/GamePromo';
import Destacados from '../components/Descatados';
import Footer from '../components/Footer';
import OfertaDelDia from '../components/OfertaDelDia';
import OfertaDia from '../components/OfertaSemanales';
import Beneficios from '../components/Beneficios';
import NexusPlus from '../components/NexusPlus';
import BannerPromocional from '../components/BannerPromocional';
import Caracteristicas from '../components/Caracteristicas';

const Principal = () => {
    useEffect(() => {
        // Manejar navegación cuando se carga la página con hash
        const hash = window.location.hash;
        if (hash) {
            const seccion = hash.substring(1); // Remover el #
            setTimeout(() => {
                const elemento = document.getElementById(seccion);
                if (elemento) {
                    elemento.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100); // Pequeño delay para asegurar que el DOM esté listo
        }
    }, []);

    return (
        <div>
            <Header/>
            <GamePromo/>
            <div id="tienda">
                <Destacados/>
                <OfertaDelDia/>
                <OfertaDia/>
            </div>
            <Beneficios/>
            <div id="nexus-plus">
                <NexusPlus/>
            </div>
            <BannerPromocional/>
            <Caracteristicas/>
            <Footer/>
        </div>
    )
}

export default Principal
