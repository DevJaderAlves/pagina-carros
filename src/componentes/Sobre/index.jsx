

import Logo from '../../../public/carro-assinatura.jpg';
import estilos from './Sobre.module.css';
import Image from 'next/image';

export default function Sobre(){
    return (
        <section className={estilos.container_sobre} id="sobre">
            <p className={estilos.primeiro_paragrafo}>O carro dos seus sonhos está aqui</p>
            <h2>Conquiste seu carro novo hoje</h2>
            <div className={estilos.container_carro}>
            <Image className={estilos.image} src={Logo} alt="carro"/>
            </div>
            <p className={estilos.segundo_paragrafo}>Com 15 anos de atenção e dedicação, estamos aqui para oferecer segurança e tranquilidade no momento da compra do seu veículo. Isso porque trabalhamos sempre para atender as necessidades dos clientes e suas famílias, oferecendo produtos e serviços de qualidade. Procuramos sempre as melhores condições para nossos clientes, pensamos além do momento da compra, construindo uma relação de confiança e fidelidade.</p>
        </section>
    );
}