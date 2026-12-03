/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Scissors, 
  MapPin, 
  Phone, 
  Instagram, 
  Calendar, 
  ArrowRight, 
  ExternalLink, 
  MessageSquare,
  Menu, 
  X,
  Navigation
} from 'lucide-react';

const LOGO_URL = "https://i.postimg.cc/KcD3DRpw/a-barbearia-logo.png";
const INSTAGRAM_URL = "https://www.instagram.com/abarbeaaria";
const WHATSAPP_NUMBER = "5581987475659";
const WHATSAPP_DISPLAY = "(81) 98747-5659";
const WHATSAGENDA_URL = "https://whatsagenda.com.br/abarbearia";

const UNITS = [
  {
    id: 'unidade-1',
    name: 'Unidade 1 — Jardim São Paulo',
    address: 'Av. São Paulo, 485 — Jardim São Paulo, Recife - PE',
    mapsQuery: 'Av. São Paulo, 485 - Jardim São Paulo, Recife - PE',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'unidade-2',
    name: 'Unidade 2 — Jardim São Paulo',
    address: 'Rua Leandro Barreto, 104 — Jardim São Paulo, Recife - PE',
    mapsQuery: 'Rua Leandro Barreto, 104 - Jardim São Paulo, Recife - PE',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'unidade-3',
    name: 'Unidade 3 — Torre',
    address: 'Rua José Bonifácio, 644 — Torre, Recife - PE',
    mapsQuery: 'Rua José Bonifácio, 644 - Torre, Recife - PE',
    image: 'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=800&q=80'
  }
];

const SERVICES = [
  {
    id: 'corte',
    title: 'Corte Masculino',
    description: 'Degradê, social, navalhado, freestyle e acabamento na régua.'
  },
  {
    id: 'barba',
    title: 'Barba e Navalha',
    description: 'Alinhamento, toalha quente e cuidados completos com a barba.'
  },
  {
    id: 'infantil',
    title: 'Corte Infantil',
    description: 'Atendimento paciente em cadeiras temáticas de carrinho para os pequenos.'
  },
  {
    id: 'coloracao',
    title: 'Coloração e Platinado',
    description: 'Luzes, platinado e pigmentação com acabamento limpo.'
  },
  {
    id: 'produtos',
    title: 'Produtos para Barba e Cabelo',
    description: 'Pomadas, óleos e itens de cuidado disponíveis nas unidades.'
  }
];

const GALLERY = [
  { url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=80', caption: 'Corte e acabamento' },
  { url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=700&q=80', caption: 'Ambiente climatizado' },
  { url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=700&q=80', caption: 'Barboterapia' },
  { url: 'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=700&q=80', caption: 'Equipe especializada' },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState(UNITS[0].name);
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openWhatsApp = (serviceName?: string, unitName?: string) => {
    let msg = 'Olá! Quero agendar um horário na A Barbearia.';
    if (serviceName) msg = `Olá! Quero agendar o serviço de ${serviceName} na A Barbearia.`;
    if (unitName) msg += ` Unidade: ${unitName}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(selectedService, selectedUnit);
    setBookingModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#F5F5F4] font-sans selection:bg-[#EAB308] selection:text-[#0C0C0C]">
      
      {/* 1. NAVEGAÇÃO SUPERIOR */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-180 ${scrolled ? 'bg-[#0C0C0C]/95 backdrop-blur-md border-b border-[#262626]' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          <a href="#" className="flex items-center gap-3">
            <img 
              src={LOGO_URL} 
              alt="A Barbearia Logo" 
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#A8A29E]">
            <a href="#servicos" className="hover:text-[#F5F5F4] transition-colors">Serviços</a>
            <a href="#unidades" className="hover:text-[#F5F5F4] transition-colors">Unidades</a>
            <a href="#espaco-kids" className="hover:text-[#F5F5F4] transition-colors">Espaço Kids</a>
            <a href="#instagram" className="hover:text-[#F5F5F4] transition-colors">Instagram</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setBookingModalOpen(true)}
              className="px-5 py-2.5 bg-[#EAB308] text-[#0C0C0C] font-semibold text-[14px] hover:bg-[#ca9a05] transition-colors cursor-pointer"
            >
              Agendar horário
            </button>
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#F5F5F4] hover:text-[#EAB308] transition-colors"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#151515] border-b border-[#262626] px-6 py-6 space-y-4">
            <nav className="flex flex-col gap-4 text-base font-medium text-[#A8A29E]">
              <a href="#servicos" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#F5F5F4]">Serviços</a>
              <a href="#unidades" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#F5F5F4]">Unidades</a>
              <a href="#espaco-kids" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#F5F5F4]">Espaço Kids</a>
              <a href="#instagram" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#F5F5F4]">Instagram</a>
            </nav>
            <div className="pt-4 border-t border-[#262626]">
              <button 
                onClick={() => { setMobileMenuOpen(false); setBookingModalOpen(true); }}
                className="w-full py-3 bg-[#EAB308] text-[#0C0C0C] font-semibold text-sm text-center cursor-pointer"
              >
                Agendar horário
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. ABERTURA (HERO EDITORIAL DE IMPACTO) */}
      <section className="pt-32 pb-24 lg:pt-44 lg:pb-32 border-b border-[#262626] bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-8">
            
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-[-0.02em] text-[#F5F5F4] leading-[1.05]">
              Corte na régua, barba alinhada e atendimento pra toda a família.
            </h1>

            <p className="text-[17px] sm:text-[19px] text-[#A8A29E] font-normal leading-relaxed max-w-2xl">
              Três unidades em Recife, no Jardim São Paulo e na Torre, com estrutura preparada para adultos e crianças.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-2">
              <button 
                onClick={() => openWhatsApp()}
                className="px-8 py-4 bg-[#EAB308] text-[#0C0C0C] font-semibold text-base hover:bg-[#ca9a05] transition-colors flex items-center gap-3 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 fill-[#0C0C0C]" />
                <span>Agendar pelo WhatsApp</span>
              </button>

              <a 
                href={WHATSAGENDA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] text-[#F5F5F4] hover:text-[#EAB308] transition-colors flex items-center gap-2 underline underline-offset-4 decoration-[#262626] hover:decoration-[#EAB308]"
              >
                <span>Prefere o WhatsAgenda online? Clique aqui</span>
                <ExternalLink className="w-4 h-4 text-[#A8A29E]" />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 3. MENU DE SERVIÇOS (LISTA EDITORIAL LIMPA) */}
      <section id="servicos" className="py-24 border-b border-[#262626] bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F5F4] tracking-[-0.02em]">
              Serviços
            </h2>
          </div>

          <div className="divide-y divide-[#262626] border-t border-b border-[#262626]">
            {SERVICES.map((service) => (
              <div 
                key={service.id}
                className="py-6 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="space-y-1 max-w-2xl">
                  <h3 className="font-display text-2xl font-semibold text-[#F5F5F4] tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-[15px] text-[#A8A29E]">
                    {service.description}
                  </p>
                </div>

                <div>
                  <button 
                    onClick={() => openWhatsApp(service.title)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#151515] hover:bg-[#EAB308] hover:text-[#0C0C0C] text-[#F5F5F4] text-sm font-medium border border-[#262626] transition-colors cursor-pointer"
                  >
                    <span>Agendar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. ESCOLHA SUA UNIDADE */}
      <section id="unidades" className="py-24 border-b border-[#262626] bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F5F4] tracking-[-0.02em]">
              Onde encontrar A Barbearia
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {UNITS.map((unit) => (
              <div 
                key={unit.id}
                className="bg-[#151515] border border-[#262626] p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="h-48 overflow-hidden border border-[#262626]">
                    <img 
                      src={unit.image} 
                      alt={unit.name} 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#F5F5F4]">
                    {unit.name}
                  </h3>

                  <p className="text-[15px] text-[#A8A29E] flex items-start gap-2.5">
                    <MapPin className="w-5 h-5 text-[#EAB308] shrink-0 mt-0.5" />
                    <span>{unit.address}</span>
                  </p>

                  <p className="text-[14px] text-[#A8A29E] italic pt-2">
                    Consulte horários disponíveis via WhatsApp ou agenda online.
                  </p>
                </div>

                <div className="pt-4 border-t border-[#262626] flex flex-col gap-3">
                  <button 
                    onClick={() => openWhatsApp(undefined, unit.name)}
                    className="w-full py-3 bg-[#EAB308] text-[#0C0C0C] font-semibold text-sm hover:bg-[#ca9a05] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 fill-[#0C0C0C]" />
                    <span>Chamar no WhatsApp</span>
                  </button>

                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(unit.mapsQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-[#0C0C0C] text-[#F5F5F4] font-medium text-sm border border-[#262626] hover:border-[#EAB308] transition-colors flex items-center justify-center gap-2"
                  >
                    <Navigation className="w-4 h-4 text-[#EAB308]" />
                    <span>Abrir no Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#A8A29E]" />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. DESTAQUE PAI & FILHO / ESPAÇO KIDS */}
      <section id="espaco-kids" className="py-24 border-b border-[#262626] bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F5F4] tracking-[-0.02em]">
                Corte infantil com paciência e cadeiras em formato de carrinho.
              </h2>

              <p className="text-[16px] sm:text-[18px] text-[#A8A29E] leading-relaxed">
                Sabemos que cortar o cabelo dos pequenos exige cuidado e um ambiente que traga segurança. Nossas unidades contam com espaço kids preparado, cadeiras temáticas em formato de carrinho e barbeiros pacientes para tornar a visita um momento tranquilo para pais e filhos.
              </p>

              <div className="pt-4">
                <button 
                  onClick={() => openWhatsApp('Corte Infantil')}
                  className="px-6 py-3.5 bg-[#151515] hover:bg-[#EAB308] hover:text-[#0C0C0C] text-[#F5F5F4] font-semibold text-sm border border-[#262626] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Agendar Corte Infantil</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#262626] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80" 
                  alt="Espaço Kids A Barbearia" 
                  className="w-full h-[380px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. PORTFÓLIO REAL E INSTAGRAM (@ABARBEAARIA) */}
      <section id="instagram" className="py-24 border-b border-[#262626] bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F5F4] tracking-[-0.02em]">
                Acompanhe no Instagram
              </h2>
              <p className="text-[16px] text-[#A8A29E] mt-2">
                Veja os cortes do dia a dia e novidades no <span className="text-[#F5F5F4] font-semibold">@abarbeaaria</span>.
              </p>
            </div>

            <a 
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#151515] hover:bg-[#EAB308] hover:text-[#0C0C0C] text-[#F5F5F4] font-semibold text-sm border border-[#262626] transition-colors inline-flex items-center gap-2 self-start md:self-auto"
            >
              <Instagram className="w-4 h-4" />
              <span>Seguir @abarbeaaria</span>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GALLERY.map((item, index) => (
              <div 
                key={index} 
                className="aspect-[4/5] overflow-hidden border border-[#262626] relative group bg-[#151515]"
              >
                <img 
                  src={item.url} 
                  alt={item.caption} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-xs text-[#F5F5F4] font-medium">{item.caption}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. RODAPÉ */}
      <footer className="bg-[#151515] py-16 border-t border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[#262626]">
            
            <div className="space-y-4">
              <img src={LOGO_URL} alt="A Barbearia" className="h-12 w-auto object-contain" />
              <p className="text-[15px] text-[#A8A29E] leading-relaxed">
                Tradição e respeito em cada corte. Três unidades em Recife para atender você.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-lg uppercase text-[#F5F5F4]">Unidades</h3>
              <ul className="space-y-2 text-[14px] text-[#A8A29E]">
                <li><strong>Unidade 1:</strong> Av. São Paulo, 485 — J.S.P</li>
                <li><strong>Unidade 2:</strong> Rua Leandro Barreto, 104 — J.S.P</li>
                <li><strong>Unidade 3:</strong> Rua José Bonifácio, 644 — Torre</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-lg uppercase text-[#F5F5F4]">Contato & Agenda</h3>
              <ul className="space-y-3 text-[14px]">
                <li>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-[#F5F5F4] hover:text-[#EAB308] transition-colors flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#EAB308]" />
                    <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                  </a>
                </li>
                <li>
                  <a href={WHATSAGENDA_URL} target="_blank" rel="noopener noreferrer" className="text-[#EAB308] hover:underline flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>WhatsAgenda Online</span>
                  </a>
                </li>
                <li>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-[#A8A29E] hover:text-[#F5F5F4] transition-colors flex items-center gap-2">
                    <Instagram className="w-4 h-4" />
                    <span>Instagram @abarbeaaria</span>
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[13px] text-[#A8A29E] gap-4">
            <p>© {new Date().getFullYear()} A Barbearia. Todos os direitos reservados.</p>
            <p>Recife — Pernambuco</p>
          </div>

        </div>
      </footer>

      {/* MOBILE WHATSAPP FLOATING BUTTON */}
      <a 
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Quero agendar um horário na A Barbearia.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-[#0C0C0C] p-4 rounded-full shadow-xl md:hidden flex items-center justify-center hover:scale-105 transition-transform"
        style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
        aria-label="WhatsApp"
      >
        <Phone className="w-6 h-6 fill-[#0C0C0C]" />
      </a>

      {/* BOOKING MODAL */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#151515] border border-[#262626] rounded-none max-w-md w-full p-6 sm:p-8 relative">
            <button 
              onClick={() => setBookingModalOpen(false)}
              className="absolute top-6 right-6 text-[#A8A29E] hover:text-[#F5F5F4]"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="font-display text-2xl font-bold uppercase text-[#F5F5F4] mb-2">
              Agendar Horário
            </h3>
            <p className="text-[14px] text-[#A8A29E] mb-6">
              Selecione a unidade e o serviço para prosseguir via WhatsApp.
            </p>

            <form onSubmit={handleModalSubmit} className="space-y-4">
              <div>
                <label className="block text-[13px] font-medium text-[#A8A29E] uppercase mb-2">Unidade</label>
                <select 
                  value={selectedUnit} 
                  onChange={(e) => setSelectedUnit(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0C0C0C] border border-[#262626] text-[#F5F5F4] text-sm focus:outline-none focus:border-[#EAB308]"
                >
                  {UNITS.map(u => (
                    <option key={u.id} value={u.name}>{u.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#A8A29E] uppercase mb-2">Serviço</label>
                <select 
                  value={selectedService} 
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0C0C0C] border border-[#262626] text-[#F5F5F4] text-sm focus:outline-none focus:border-[#EAB308]"
                >
                  {SERVICES.map(s => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <button 
                  type="submit"
                  className="w-full py-3.5 bg-[#EAB308] text-[#0C0C0C] font-semibold text-sm hover:bg-[#ca9a05] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-[#0C0C0C]" />
                  <span>Continuar para o WhatsApp</span>
                </button>

                <a 
                  href={WHATSAGENDA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#0C0C0C] text-[#F5F5F4] font-medium text-sm border border-[#262626] text-center hover:border-[#EAB308] transition-colors"
                >
                  Prefiro agendar pelo WhatsAgenda online
                </a>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
