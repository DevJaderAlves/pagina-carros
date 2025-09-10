import Link from "next/link";
import estilos from "./Topo.module.css";


export default function Topo(){
    return (
        <header className={estilos.container_topo}>
            <h1>Carros & Cia.</h1>
            <nav className={estilos.container_links}>
                <Link className={estilos.links} href="#sobre">Sobre</Link>
                <Link className={estilos.links} href="#consultores">Consultores</Link>
                <Link className={estilos.links} href="#endereco">Endereço</Link>
                <Link className={estilos.links} href="#promocoes">Promoções</Link>
            </nav>
        </header>
    );
}