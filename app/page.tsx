"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Flower2,
  Heart,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useState } from "react";
import Booking from "@/components/Booking";
import { WHATSAPP_NUMBER, SERVICES } from "@/lib/booking-config";

const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá, Diana! Gostaria de informações sobre os atendimentos.")}`;
const benefits = [
  {
    icon: Heart,
    title: "Atendimento personalizado",
    text: "Cada detalhe pensado para você.",
  },
  {
    icon: ShieldCheck,
    title: "Ambiente higienizado",
    text: "Cuidado e atenção em cada etapa.",
  },
  {
    icon: Sparkles,
    title: "Produtos de qualidade",
    text: "Acabamento bonito e delicado.",
  },
  {
    icon: CalendarDays,
    title: "Agendamento fácil",
    text: "Escolha seu melhor dia e horário.",
  },
  {
    icon: Clock3,
    title: "Atendimento pontual",
    text: "Seu tempo também merece cuidado.",
  },
];
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const goBooking = () =>
    document
      .getElementById("agendamento")
      ?.scrollIntoView({ behavior: "smooth" });
  return (
    <main>
      <header className="site-header">
        <a href="#inicio" className="brand">
          <Image
            src="/logo-diana.webp"
            alt="Logo Diana Souza Nails Designer"
            width={88}
            height={64}
            priority
          />
        </a>
        <button
          className="menu-toggle"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a onClick={() => setMenuOpen(false)} href="#inicio">
            Início
          </a>
          <a onClick={() => setMenuOpen(false)} href="#sobre">
            Sobre
          </a>
          <a onClick={() => setMenuOpen(false)} href="#servicos">
            Serviços
          </a>
          <a onClick={() => setMenuOpen(false)} href="#agendamento">
            Agendamento
          </a>
          <a onClick={() => setMenuOpen(false)} href="#contato">
            Contato
          </a>
          <a className="nav-cta" href="#agendamento">
            Agendar horário <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>
      <section id="inicio" className="hero">
        <div className="hero-flower flower-one">✿</div>
        <div className="hero-flower flower-two">✧</div>
        <div className="hero-copy">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow"
          >
            <span /> BELEZA EM CADA DETALHE <span />
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Suas unhas impecáveis com <em>atendimento exclusivo</em>
          </motion.h1>
          <p>
            Um momento só seu, com cuidado, delicadeza e beleza em cada detalhe.
          </p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={goBooking}>
              Agendar agora <ArrowUpRight size={17} />
            </button>
            <a
              className="button button-outline"
              href={wa}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} /> Falar no WhatsApp
            </a>
          </div>
          <div className="hero-note">
            <Star size={14} fill="currentColor" /> Cuidado especial, do início
            ao acabamento
          </div>
        </div>
        <motion.div
          className="hero-logo"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <div className="logo-frame">
            <Image
              src="/logo-diana.webp"
              alt="Diana Souza Nails Designer"
              width={520}
              height={380}
              priority
            />
          </div>
          <span className="logo-caption">
            NAIL DESIGNER <i>✦</i> BEAUTY EXPERIENCE
          </span>
        </motion.div>
        <a className="scroll-cue" href="#sobre">
          <ArrowDown size={16} /> role para descobrir
        </a>
      </section>
      <div className="ticker">
        <span>BELEZA</span> ✦ <span>AUTOCUIDADO</span> ✦ <span>DELICADEZA</span>{" "}
        ✦ <span>VOCÊ MERECE</span> ✦ <span>BELEZA</span>
      </div>
      <section id="sobre" className="section about">
        <div className="about-art">
          <div className="about-circle">
            <Flower2 size={42} />
            <span>DS</span>
            <small>BEAUTY STUDIO</small>
          </div>
          <div className="about-stamp">
            feito com
            <br />
            <b>carinho</b>
            <br />
            para você
          </div>
        </div>
        <div className="about-copy">
          <span className="eyebrow">UM CUIDADO QUE VOCÊ SENTE</span>
          <h2>
            Mais do que unhas bonitas, <em>um momento seu.</em>
          </h2>
          <p>
            Cada atendimento é realizado com dedicação, carinho e atenção aos
            mínimos detalhes. Nosso compromisso vai além da beleza das unhas:
            prezamos por um ambiente cuidadosamente higienizado, materiais de
            qualidade e procedimentos que garantem segurança, conforto e
            bem-estar em cada visita.
          </p>
          <a className="text-link" href="#agendamento">
            Reserve seu momento <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
      <section id="servicos" className="section services">
        <div className="section-heading">
          <span className="eyebrow">UM TOQUE DE BELEZA</span>
          <h2>
            Nossos <em>serviços</em>
          </h2>
          <p>Escolha o cuidado que combina com você.</p>
        </div>
        <div className="service-grid">
          {SERVICES.map((service, i) => (
            <motion.article
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="service-number">0{i + 1}</div>
              <div className="service-icon">
                <Flower2 size={26} />
              </div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <button onClick={goBooking} className="service-link">
                Agendar este serviço <ArrowUpRight size={15} />
              </button>
            </motion.article>
          ))}
        </div>
      </section>
      <section className="quote-band">
        <div className="quote-mark">“</div>
        <p>
          Pequenos detalhes fazem toda a diferença.
          <br />
          <em>Permita-se esse cuidado.</em>
        </p>
        <span>DIANA SOUZA · NAIL DESIGNER</span>
      </section>
      <section className="section benefits">
        <div className="section-heading">
          <span className="eyebrow">SUA EXPERIÊNCIA EM PRIMEIRO LUGAR</span>
          <h2>
            O cuidado está em <em>cada detalhe</em>
          </h2>
        </div>
        <div className="benefit-grid">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div className="benefit" key={title}>
              <div>
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="agendamento" className="booking-section">
        <div className="section-heading">
          <span className="eyebrow">SEU MOMENTO COMEÇA AQUI</span>
          <h2>
            Agende seu <em>horário</em>
          </h2>
          <p>Preencha os dados abaixo para solicitar seu atendimento.</p>
        </div>
        <Booking />
      </section>
      <section id="contato" className="contact">
        <div className="contact-inner">
          <div>
            <span className="eyebrow">VAMOS CONVERSAR?</span>
            <h2>
              Será um prazer <em>cuidar de você.</em>
            </h2>
            <p>Ficou com alguma dúvida? Entre em contato pelo WhatsApp.</p>
            <a
              className="button button-light"
              href={wa}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Conversar pelo WhatsApp{" "}
              <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="contact-detail">
            <span>WHATSAPP</span>
            <a href={wa} target="_blank" rel="noreferrer">
              (83) 98655-0542
            </a>
            <small>Toque para iniciar uma conversa</small>
          </div>
        </div>
        <div className="contact-ornament">✿</div>
      </section>
      <footer className="footer">
        <Image
          src="/logo-diana.webp"
          alt="Diana Souza Nails Designer"
          width={110}
          height={80}
        />
        <p>Beleza, carinho e delicadeza em cada detalhe.</p>
        <span>
          © {new Date().getFullYear()} Diana Souza. Todos os direitos
          reservados.
        </span>
      </footer>
      <a
        className="floating-whatsapp"
        href={wa}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar pelo WhatsApp"
      >
        <MessageCircle size={23} />
      </a>
    </main>
  );
}
