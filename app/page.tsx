import {
  Home as HomeIcon,
  TrendingUp,
  BrainCircuit,
  Target,
  ShieldCheck,
  Users,
  MessageCircle,
  Cpu,
  Building2,
  Handshake,
  ChevronDown,
} from 'lucide-react';
import Simulator from './components/Simulator';
import ScrollTopButton from './components/ScrollTopButton';
import ConquistaCard from './components/ConquistaCard';
import Image from 'next/image';

const conquistas = [
  { Icon: HomeIcon,    titulo: 'Primeiro Imóvel ou Veículo',  descricao: 'Orientação estratégica para a aquisição com inteligência financeira — sem os juros abusivos do financiamento tradicional.' },
  { Icon: TrendingUp,  titulo: 'Alavancagem Patrimonial',     descricao: 'Use o consórcio como ferramenta de multiplicação de patrimônio. Faça seu capital trabalhar por você.' },
  { Icon: BrainCircuit,titulo: 'Inteligência Artificial',     descricao: 'Nossa tecnologia identifica os melhores grupos e cotas disponíveis no mercado para o seu perfil.' },
  { Icon: Target,      titulo: 'Plano 100% Personalizado',    descricao: 'Elaboramos o plano estratégico que realmente funciona para você, com foco total no resultado.' },
  { Icon: ShieldCheck, titulo: 'Aposentadoria Previsível',    descricao: 'Estratégias para garantir uma aposentadoria sólida e previsível sem comprometer o seu presente.' },
  { Icon: Users,       titulo: 'Atendimento Consultivo',      descricao: 'Especialistas altamente qualificados, atendimento empático e direto — com foco no seu objetivo.' },
];

const passos = [
  { numero: '01', imagem: '/como-funciona/diagnostico.png',  titulo: 'Diagnóstico estratégico',  descricao: 'Após o contato, iniciamos o diagnóstico baseado nos seus objetivos, desejos e perfil financeiro.' },
  { numero: '02', imagem: '/como-funciona/ia.png',           titulo: 'Análise com IA',            descricao: 'Nossa inteligência artificial mapeia os melhores grupos e cotas disponíveis no mercado para você.' },
  { numero: '03', imagem: '/como-funciona/apresentacao.png', titulo: 'Apresentação das opções',   descricao: 'Apresentamos as possibilidades para sua aprovação. Alinhada a estratégia, iniciamos sua inscrição.' },
  { numero: '04', imagem: '/como-funciona/administracao.png',titulo: 'Administração completa',    descricao: 'Todo o processo é administrado por nós. Você conquista — nós cuidamos de cada etapa da jornada.' },
];

const paraQuem = [
  { titulo: 'Sonho de imóvel ou veículo',  descricao: 'Para quem quer conquistar o primeiro imóvel ou veículo com inteligência financeira e planejamento estratégico.' },
  { titulo: 'Alavancagem de patrimônio',   descricao: 'Para quem deseja usar o consórcio como ferramenta de Alavancagem Financeira e/ou Patrimonial.' },
  { titulo: 'Aposentadoria com segurança', descricao: 'Para quem quer garantir uma aposentadoria previsível e sólida sem comprometer o presente.' },
];

const credibilidade = [
  { Icon: Cpu,       texto: 'IA para os melhores grupos'    },
  { Icon: Building2, texto: 'Top administradoras do Brasil' },
  { Icon: Target,    texto: 'Foco 100% no seu resultado'    },
  { Icon: Handshake, texto: 'Atendimento empático e direto' },
];

const faixaItens = [
  { Icon: BrainCircuit,  texto: 'IA para os melhores grupos'      },
  { Icon: Target,        texto: 'Plano estratégico personalizado'  },
  { Icon: MessageCircle, texto: 'Especialistas via WhatsApp'       },
  { Icon: ShieldCheck,   texto: 'Autorizado pelo Banco Central'    },
];

const depoimentos = [
  { nome: 'Carlos M.',  texto: 'Sempre quis comprar minha casa, mas o financiamento tinha juros absurdos. Com a estratégia da MP, a parcela cabia no meu salário e fui contemplado em 8 meses.',           plano: 'Consórcio Imóvel · R$ 200.000' },
  { nome: 'Fernanda S.',texto: 'A equipe da MP entendeu minha situação e montou um plano estratégico real. Atendimento consultivo, sem enrolação. Recomendo muito.',                                        plano: 'Consórcio Auto · R$ 65.000'   },
  { nome: 'Roberto A.', texto: 'Usei o consórcio para alavancagem patrimonial do meu negócio. O plano estratégico foi exatamente o que eu precisava. Resultado acima das expectativas.',                   plano: 'Consórcio Serviço · R$ 20.000'},
];

const faqs = [
  { pergunta: 'Qual é o custo do consórcio?',      resposta: 'No consórcio, você paga uma taxa de administração — sem os encargos do financiamento bancário tradicional. O valor exato varia por plano e administradora. Consulte nossos especialistas para uma simulação personalizada.' },
  { pergunta: 'Quando recebo meu crédito?',        resposta: 'Todo mês há sorteios e lances entre os participantes. Você pode ser contemplado nos primeiros meses ou usar um lance para antecipar a contemplação.' },
  { pergunta: 'Preciso ter nome limpo?',           resposta: 'Na maioria dos planos, a análise é simplificada. Consulte nossos especialistas — temos opções para diferentes perfis financeiros.' },
  { pergunta: 'O que é Alavancagem Patrimonial?',  resposta: 'É a estratégia de usar o consórcio para multiplicar seu patrimônio — por exemplo, usar um crédito contemplado para adquirir um imóvel que gera renda, potencializando seu capital sem comprometer o fluxo financeiro atual.' },
  { pergunta: 'Como funciona o atendimento?',      resposta: 'Após a simulação, nossa equipe entra em contato pelo WhatsApp. Fazemos um diagnóstico completo, identificamos os melhores grupos com IA e apresentamos o plano personalizado para você.' },
];

/* ── Helpers de tipografia responsiva reutilizáveis ── */
const H2 = 'font-serif text-3xl sm:text-4xl lg:text-5xl font-bold';
const EYEBROW = 'text-xs font-semibold tracking-[0.25em] uppercase mb-4';
const SECTION_PY = 'py-16 sm:py-20 lg:py-24';

export default function Home() {
  return (
    <main style={{ background: '#0a0a0a', color: '#f0f0f0' }}>

      {/* ══════════════════ HERO ══════════════════ */}
      <section
        className="relative min-h-screen flex items-center pt-12 pb-16 sm:pt-16 sm:pb-24 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #0d0d0d 0%, #111111 50%, #0a0a0a 100%)' }}
      >
        <div className="absolute top-0 right-0 w-[400px] lg:w-[600px] h-[400px] lg:h-[600px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.06) 0%, transparent 70%)', transform: 'translate(20%, -20%)' }} />
        <div className="absolute bottom-0 left-0 w-[300px] lg:w-[400px] h-[300px] lg:h-[400px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.04) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />
        <div className="absolute inset-0 pointer-events-none opacity-[0.015]"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, #C9A227 0px, #C9A227 1px, transparent 1px, transparent 60px)' }} />

        <div className="max-w-6xl mx-auto w-full relative">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Texto — aparece abaixo do simulador no mobile */}
            <div className="order-2 lg:order-1 text-center lg:text-left">
              <div className="flex items-center gap-3 mb-6 justify-center lg:justify-start">
                <div className="h-px w-8" style={{ background: 'linear-gradient(90deg, transparent, #C9A227)' }} />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: '#C9A227' }}>
                  Consultoria Estratégica em Consórcio
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] mb-5">
                <span style={{ color: '#f0f0f0' }}>Consórcio com</span>
                <br />
                <span style={{ color: '#f0f0f0' }}>estratégia,</span>
                <br />
                <em className="text-gold-gradient not-italic">é conquista.</em>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed mb-8 mx-auto lg:mx-0" style={{ color: '#888', maxWidth: '460px' }}>
                Estratégias inteligentes e inteligência artificial para alavancar seus sonhos — na construção e expansão do seu patrimônio, com foco na saúde do seu capital.
              </p>

              <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 justify-center lg:justify-start">
                {['Sem SPC/Serasa', 'IA para seu perfil', 'Plano personalizado', 'Taxa de adm. baixa'].map((label) => (
                  <span key={label}
                    className="flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full"
                    style={{ border: '1px solid rgba(201,162,39,0.25)', color: '#aaa', background: 'rgba(201,162,39,0.05)' }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#C9A227', display: 'inline-block', flexShrink: 0 }} />
                    {label}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 max-w-xs sm:max-w-sm mx-auto lg:mx-0"
                style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                {[
                  { valor: '5.000+', label: 'Clientes'      },
                  { valor: '15+',    label: 'Anos de mercado' },
                  { valor: '100%',   label: 'Personalizado'  },
                ].map((s) => (
                  <div key={s.label} className="text-center lg:text-left">
                    <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-gradient">{s.valor}</p>
                    <p className="text-xs mt-1" style={{ color: '#555' }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulador — aparece primeiro no mobile */}
            <div className="order-1 lg:order-2">
              <Simulator />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ FAIXA ══════════════════ */}
      <div style={{ background: 'linear-gradient(90deg, #0a0a0a, #1a1500, #0a0a0a)', borderTop: '1px solid rgba(201,162,39,0.15)', borderBottom: '1px solid rgba(201,162,39,0.15)' }}
        className="py-4">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-3 sm:gap-x-8 sm:gap-y-3">
            {faixaItens.map(({ Icon, texto }) => (
              <span key={texto} className="flex items-center gap-2 text-xs font-medium tracking-wide">
                <Icon size={13} color="#C9A227" strokeWidth={1.5} className="flex-shrink-0" />
                <span style={{ color: '#999' }}>{texto}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════ O QUE VOCÊ VAI CONQUISTAR ══════════════════ */}
      <section className={`${SECTION_PY} px-4`} style={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #111 50%, #0a0a0a 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <p className={EYEBROW} style={{ color: '#C9A227' }}>Proposta de valor</p>
            <h2 className={`${H2} text-white mb-4`}>
              O que você vai <em className="text-gold-gradient not-italic">conquistar?</em>
            </h2>
            <div className="gold-line mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {conquistas.map((c) => (
              <ConquistaCard key={c.titulo} Icon={c.Icon} titulo={c.titulo} descricao={c.descricao} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ COMO FUNCIONA ══════════════════ */}
      <section className={`${SECTION_PY} px-4`} style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <p className={EYEBROW} style={{ color: '#C9A227' }}>O processo</p>
            <h2 className={`${H2} text-white mb-4`}>Como funciona?</h2>
            <p className="text-sm sm:text-base max-w-md mx-auto" style={{ color: '#555' }}>
              Do diagnóstico à contemplação — cuidamos de cada etapa por você.
            </p>
            <div className="gold-line mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {passos.map((p) => (
              <div key={p.numero} className="relative rounded-2xl overflow-hidden group"
                style={{ aspectRatio: '3/4' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.imagem} alt={p.titulo}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0.15) 100%)' }} />
                <div className="absolute top-3 left-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-serif font-bold text-xs sm:text-sm"
                    style={{ background: 'linear-gradient(135deg, #E2C05A, #C9A227)', color: '#000' }}>
                    {p.numero}
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5">
                  <h3 className="font-semibold text-white text-xs sm:text-base mb-1">{p.titulo}</h3>
                  <p className="text-[10px] sm:text-xs leading-relaxed hidden sm:block" style={{ color: '#aaa' }}>{p.descricao}</p>
                </div>
                <div className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{ border: '1px solid rgba(201,162,39,0.15)' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ PARA QUEM É ══════════════════ */}
      <section className={`${SECTION_PY} px-4 relative overflow-hidden`}
        style={{ background: 'linear-gradient(160deg, #0f0d00 0%, #111 40%, #0a0a0a 100%)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(201,162,39,0.05) 0%, transparent 60%)' }} />
        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-10 sm:mb-14">
            <p className={EYEBROW} style={{ color: '#C9A227' }}>Ideal para você</p>
            <h2 className={`${H2} text-white mb-4`}>
              Pra quem é a nossa <em className="text-gold-gradient not-italic">consultoria?</em>
            </h2>
            <div className="gold-line mx-auto mt-5" />
          </div>
          <div className="space-y-3 sm:space-y-4 mb-10 sm:mb-12">
            {paraQuem.map((item, i) => (
              <div key={item.titulo} className="flex gap-4 items-start rounded-2xl p-4 sm:p-6"
                style={{ background: 'rgba(201,162,39,0.03)', border: '1px solid rgba(201,162,39,0.12)' }}>
                <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-serif font-bold text-sm"
                  style={{ background: 'linear-gradient(135deg, #E2C05A, #C9A227)', color: '#000' }}>
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm sm:text-base mb-1">{item.titulo}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: '#666' }}>{item.descricao}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <ScrollTopButton label="Quero ser atendido por um Especialista" />
          </div>
        </div>
      </section>

      {/* ══════════════════ MISSÃO ══════════════════ */}
      <section className="relative overflow-hidden"
        style={{ borderTop: '1px solid rgba(201,162,39,0.2)', borderBottom: '1px solid rgba(201,162,39,0.2)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/fundo-nossamissao.png" alt="" className="w-full block" />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(135deg, rgba(10,8,0,0.68) 0%, rgba(8,6,0,0.72) 50%, rgba(10,8,0,0.68) 100%)' }} />
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(201,162,39,0.08) 0%, transparent 60%)' }} />
        <div className="absolute inset-0 flex items-center justify-center px-5">
          <div className="max-w-3xl mx-auto text-center relative w-full">
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.3em] uppercase mb-4 sm:mb-6"
              style={{ color: 'rgba(201,162,39,0.6)' }}>Nossa missão</p>
            <blockquote className="font-serif text-xl sm:text-3xl lg:text-4xl font-bold leading-snug"
              style={{ color: '#E2C05A' }}>
              &ldquo;Elaborar o plano estratégico que funcione para{' '}
              <em className="not-italic underline decoration-[#C9A227] decoration-1 underline-offset-4">você</em>,
              com atendimento personalizado e foco no resultado.&rdquo;
            </blockquote>
            <div className="gold-line mx-auto mt-6 sm:mt-8" />
          </div>
        </div>
      </section>

      {/* ══════════════════ POR QUE CONFIAR ══════════════════ */}
      <section className={`${SECTION_PY} px-4`} style={{ background: '#0a0a0a' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <p className={EYEBROW} style={{ color: '#C9A227' }}>Credibilidade</p>
            <h2 className={`${H2} text-white`}>
              Por que confiar <em className="text-gold-gradient not-italic">em nós?</em>
            </h2>
            <div className="gold-line mx-auto mt-5" />
          </div>
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            <div className="rounded-3xl p-5 sm:p-8 flex flex-col gap-5 sm:gap-6"
              style={{ background: '#111', border: '1px solid #1e1e1e' }}>
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: '#aaa' }}>
                A <strong className="text-white">MP Consórcios</strong> surgiu da união de dois profissionais com trajetórias complementares — com mentalidade totalmente focada no cliente.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: '#666' }}>
                Unimos experiências e conhecimentos de mercado para formar parcerias com as principais administradoras de consórcio do Brasil — entregando sempre o melhor grupo e a melhor estratégia.
              </p>
              <div className="grid grid-cols-2 gap-3 mt-auto">
                {credibilidade.map(({ Icon, texto }) => (
                  <div key={texto} className="flex items-center gap-2.5 rounded-xl p-3"
                    style={{ background: '#161616', border: '1px solid #1e1e1e' }}>
                    <Icon size={15} color="#C9A227" strokeWidth={1.5} className="flex-shrink-0" />
                    <span className="text-xs font-medium leading-tight" style={{ color: '#888' }}>{texto}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl p-5 sm:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden"
              style={{ background: 'linear-gradient(160deg, #1a1400 0%, #111 60%, #0a0a0a 100%)', border: '1px solid rgba(201,162,39,0.25)', boxShadow: '0 0 60px rgba(201,162,39,0.08)' }}>
              <div className="absolute inset-0 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 50% 30%, rgba(201,162,39,0.08) 0%, transparent 60%)' }} />
              <div className="w-28 sm:w-36 relative mb-6 sm:mb-8 z-10" style={{ height: '64px' }}>
                <Image src="/logo.png" alt="MP Consórcios" fill className="object-contain" />
              </div>
              <p className="font-serif text-lg sm:text-xl font-semibold mb-2 sm:mb-3 z-10" style={{ color: '#E2C05A' }}>
                Compromisso com o SEU resultado
              </p>
              <p className="text-xs sm:text-sm mb-6 sm:mb-8 z-10" style={{ color: '#555' }}>
                Autorizado pelo Banco Central do Brasil. Parcerias com as principais administradoras do país.
              </p>
              <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full pt-5 sm:pt-6 z-10"
                style={{ borderTop: '1px solid rgba(201,162,39,0.15)' }}>
                {[{ n: '5k+', l: 'Clientes' }, { n: '15+', l: 'Anos no mercado' }, { n: '100%', l: 'Dedicação' }].map((s) => (
                  <div key={s.l}>
                    <p className="font-serif text-xl sm:text-2xl font-bold text-gold-gradient">{s.n}</p>
                    <p className="text-[10px] sm:text-xs mt-0.5" style={{ color: '#444' }}>{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ DEPOIMENTOS ══════════════════ */}
      <section className={`${SECTION_PY} px-4`} style={{ background: '#0d0d0d' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <p className={EYEBROW} style={{ color: '#C9A227' }}>Histórias reais</p>
            <h2 className={`${H2} text-white mb-4`}>
              Quem já <em className="text-gold-gradient not-italic">realizou</em>
            </h2>
            <div className="gold-line mx-auto mt-5" />
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
            {depoimentos.map((d) => (
              <div key={d.nome} className="rounded-2xl p-5 sm:p-6 flex flex-col"
                style={{ background: '#141414', border: '1px solid #1e1e1e' }}>
                <span className="font-serif text-4xl sm:text-5xl leading-none mb-3 select-none"
                  style={{ color: 'rgba(201,162,39,0.3)' }}>&ldquo;</span>
                <p className="text-xs sm:text-sm leading-relaxed flex-1 mb-5 sm:mb-6" style={{ color: '#888' }}>{d.texto}</p>
                <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid #1e1e1e' }}>
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-serif font-bold text-sm flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #E2C05A, #C9A227)', color: '#000' }}>
                    {d.nome.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{d.nome}</p>
                    <p className="text-[10px] sm:text-[11px]" style={{ color: '#C9A227' }}>{d.plano}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ FAQ ══════════════════ */}
      <section className={`${SECTION_PY} px-4`} style={{ background: '#0a0a0a' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <p className={EYEBROW} style={{ color: '#C9A227' }}>Dúvidas frequentes</p>
            <h2 className={`${H2} text-white`}>
              Perguntas & <em className="text-gold-gradient not-italic">Respostas</em>
            </h2>
            <div className="gold-line mx-auto mt-5" />
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.pergunta} className="group rounded-2xl overflow-hidden"
                style={{ background: '#111', border: '1px solid #1e1e1e' }}>
                <summary className="flex justify-between items-center p-4 sm:p-6 cursor-pointer font-semibold text-sm sm:text-base select-none list-none transition-colors hover:text-white"
                  style={{ color: '#aaa' }}>
                  <span className="pr-4">{f.pergunta}</span>
                  <ChevronDown size={16} color="#C9A227" strokeWidth={1.5}
                    className="flex-shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-4 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm leading-relaxed pt-4"
                  style={{ color: '#555', borderTop: '1px solid #1a1a1a' }}>
                  {f.resposta}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ CTA FINAL ══════════════════ */}
      <section className="py-20 sm:py-28 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #0f0d00 0%, #111 40%, #0a0a0a 100%)', borderTop: '1px solid rgba(201,162,39,0.12)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(201,162,39,0.08) 0%, transparent 60%)' }} />
        <div className="max-w-2xl mx-auto text-center relative px-2">
          <div className="gold-line mx-auto mb-6 sm:mb-8" />
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-5 leading-tight">
            Pronto para conquistar{' '}
            <em className="text-gold-gradient not-italic">com estratégia?</em>
          </h2>
          <p className="text-base sm:text-lg mb-8 sm:mb-10" style={{ color: '#666' }}>
            Simule agora e fale com um especialista. A administração de todo o processo é feita inteiramente por nós.
          </p>
          <ScrollTopButton />
          <p className="text-xs mt-5 sm:mt-6" style={{ color: '#333' }}>
            Sem consulta ao SPC/Serasa · Sem compromisso · Resultado imediato
          </p>
        </div>
      </section>

      {/* ══════════════════ FOOTER ══════════════════ */}
      <footer style={{ background: '#050505', borderTop: '1px solid rgba(201,162,39,0.12)' }}
        className="py-10 sm:py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center mb-8 sm:mb-10">
            <div className="w-28 sm:w-32 relative mb-5" style={{ height: '64px' }}>
              <Image src="/logo.png" alt="MP Consórcios" fill className="object-contain" />
            </div>
            <div className="gold-line" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-sm text-center mb-8 sm:mb-10">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase mb-3 sm:mb-4" style={{ color: '#C9A227' }}>Contato</p>
              <p style={{ color: '#555' }}>contato@mpconsorcios.com</p>
              <a href="https://wa.me/5527998989820"
                className="mt-2 inline-block font-medium hover:opacity-80 transition-opacity"
                style={{ color: '#C9A227' }} target="_blank" rel="noopener noreferrer">
                (27) 9.9898-9820
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase mb-3 sm:mb-4" style={{ color: '#C9A227' }}>Redes sociais</p>
              <a href="https://instagram.com/mpconsorciosvix"
                className="font-medium hover:opacity-80 transition-opacity"
                style={{ color: '#888' }} target="_blank" rel="noopener noreferrer">
                @mpconsorciosvix
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase mb-3 sm:mb-4" style={{ color: '#C9A227' }}>Endereço</p>
              <p style={{ color: '#555' }}>Omni Office Towers – Sala 1401</p>
              <p style={{ color: '#555' }}>Gelú Vervloet dos Santos, 500</p>
              <p style={{ color: '#555' }}>Jardim Camburi, Vitória/ES</p>
            </div>
          </div>
          <div className="text-center text-xs pt-6 sm:pt-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)', color: '#333' }}>
            <p className="mb-1">
              <strong style={{ color: '#555' }}>MP Consórcios</strong> — Administradora autorizada pelo Banco Central do Brasil
            </p>
            <p>© {new Date().getFullYear()} MP Consórcios. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
