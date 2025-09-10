

import Logo from '../../../public/consultores.jpg';
import estilos from './Consultores.module.css';
import Image from 'next/image';

export default function Consultores(){
    return (
        <section className={estilos.container} id="consultores">
            <h2>Consultores</h2>
            <Image className={estilos.image} src={Logo} alt="chave"/>
            <p className={estilos.paragrafo}>A Carros & Cia. conta com um time de profissionais qualificados com vários anos de experiência no mercado. Entre em contato conosco, nossos consultores terão prazer em atendê-lo. <span className={estilos.amarelo}>Falar com os consultores</span></p>
        </section>
    );
}