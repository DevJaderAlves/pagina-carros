
import Logo from '../../../public/banner.png';
import estilos from './Banner.module.css';
import Image from 'next/image';

export default function Banner(){
    return (
        <section className={estilos.container}>
            <Image className={estilos.image} src={Logo} alt="banner" layout="fill" object-fit="contain" priority/>
        </section>
    );
}