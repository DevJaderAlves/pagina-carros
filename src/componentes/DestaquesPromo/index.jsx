import Image from "next/image";
import estilos from "./DestaquesPromo.module.css";

const carros = [
  { id: 1,  nome: "Hatch X",   ano: 2022, preco: 82990,  desconto: 12, img: "/carros/carro1.png" },
  { id: 2,  nome: "Sedan Y",   ano: 2021, preco: 99990,  desconto: 10, img: "/carros/carro2.png" },
  { id: 3,  nome: "SUV Z",     ano: 2023, preco: 129990, desconto: 8,  img: "/carros/carro3.jpg" },
  { id: 4,  nome: "Pickup A",  ano: 2020, preco: 139900, desconto: 15, img: "/carros/carro4.jpg" },
  { id: 5,  nome: "Crossover", ano: 2022, preco: 109900, desconto: 7,  img: "/carros/carro5.jpg" },
  { id: 6,  nome: "Compacto",  ano: 2024, preco: 89990,  desconto: 9,  img: "/carros/carro6.jpg" },
  { id: 7,  nome: "Fastback",  ano: 2023, preco: 149900, desconto: 11, img: "/carros/carro7.jpg" },
  { id: 8,  nome: "Minivan",   ano: 2019, preco: 71990,  desconto: 6,  img: "/carros/carro8.jpg" },
  { id: 9,  nome: "Wagon",     ano: 2022, preco: 98990,  desconto: 10, img: "/carros/carro9.jpg" },
  { id: 10, nome: "Coupe",     ano: 2021, preco: 159900, desconto: 14, img: "/carros/carro10.jpg" },
  { id: 11, nome: "Elétrico",  ano: 2024, preco: 209900, desconto: 9,  img: "/carros/carro11.png" },
  { id: 12, nome: "Híbrido",   ano: 2023, preco: 179900, desconto: 13, img: "/carros/carro12.jpg" },
];

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export default function DestaquesPromo(){
  return (
    <section id="promocoes" className={estilos.container}>
      <div className={estilos.header}>
        <h2 className={estilos.titulo}>Modelos em promoção</h2>
        <span className={estilos.sub}>Ofertas válidas esta semana</span>
      </div>

      <div className={estilos.grid}>
        {carros.map((c) => {
          const precoPromo = Math.round(c.preco * (1 - c.desconto / 100));
          return (
            <article key={c.id} className={estilos.card} aria-label={`${c.nome} ${c.ano}`}>
              <div className={estilos.imgWrap}>
                <Image src={c.img} alt={c.nome} fill className={estilos.img} sizes="(max-width: 1024px) 100vw, 1024px"/>
                <div className={estilos.badge} aria-hidden>
                  -{c.desconto}% OFF
                </div>
              </div>

              <div className={estilos.info}>
                <h3 className={estilos.nome}>{c.nome}</h3>
                <p className={estilos.meta}>
                  <span className={estilos.ano}>{c.ano}</span>
                  <span className={estilos.dot}>•</span>
                  <span className={estilos.precoAntigo}>{brl.format(c.preco)}</span>
                </p>
                <p className={estilos.precoLinha}>
                  <span className={estilos.precoNovo}>{brl.format(precoPromo)}</span>
                  <span className={estilos.chip}>até 12x</span>
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
