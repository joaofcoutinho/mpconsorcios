'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Home, Car, Briefcase, Lock } from 'lucide-react';
import { Categoria, getPlanosCategoria, formatarMoeda } from '../data/consorcios';

type Modo    = 'parcela' | 'credito';
type Etapa   = 'form' | 'selecao' | 'resultado';

interface FormData { nome: string; whatsapp: string; }

const CATEGORIAS = [
  { valor: 'IMOVEL'  as Categoria, label: 'Imóvel',    Icon: Home      },
  { valor: 'AUTO'    as Categoria, label: 'Automóvel', Icon: Car       },
  { valor: 'SERVICO' as Categoria, label: 'Serviço',   Icon: Briefcase },
];

/* ── Etapa 1: Formulário ───────────────────────────────── */
function FormCaptura({ onSubmit }: { onSubmit: (data: FormData) => void }) {
  const [form, setForm] = useState<FormData>({ nome: '', whatsapp: '' });

  const inputStyle = { background: '#111', border: '1px solid #2a2a2a' };

  return (
    <div className="p-8">
      <div className="flex justify-center mb-7">
        <div className="w-28 h-16 relative">
          <Image src="/logo.png" alt="MP Consórcios" fill className="object-contain" priority />
        </div>
      </div>

      <div className="text-center mb-8">
        <p className="font-serif text-white text-xl font-semibold mb-2">Simule seu consórcio</p>
        <p className="text-sm" style={{ color: '#666' }}>
          Preencha seus dados para acessar o simulador personalizado.
        </p>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); if (form.nome.trim() && form.whatsapp.trim()) onSubmit(form); }} className="space-y-3">
        <div>
          <label className="block text-xs font-medium mb-1.5 tracking-wide" style={{ color: '#888' }}>Nome completo</label>
          <input type="text" placeholder="Ex: João Silva" value={form.nome}
            onChange={(e) => setForm({ ...form, nome: e.target.value })} required
            className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none transition-colors"
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = '#C9A227')}
            onBlur={(e)  => (e.target.style.borderColor = '#2a2a2a')}
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5 tracking-wide" style={{ color: '#888' }}>WhatsApp</label>
          <input type="tel" placeholder="(27) 9 9999-9999" value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} required
            className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none transition-colors"
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = '#C9A227')}
            onBlur={(e)  => (e.target.style.borderColor = '#2a2a2a')}
          />
        </div>
        <div className="pt-2">
          <button type="submit"
            className="w-full font-bold py-4 rounded-xl text-sm tracking-widest uppercase transition-all hover:opacity-90 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #E2C05A 0%, #C9A227 50%, #A07D12 100%)', color: '#000' }}>
            Continuar →
          </button>
        </div>
        <div className="flex items-center justify-center gap-1.5 pt-1">
          <Lock size={11} style={{ color: '#444' }} />
          <p className="text-[10px]" style={{ color: '#444' }}>Seus dados estão protegidos. Sem spam.</p>
        </div>
      </form>
    </div>
  );
}

/* ── Etapa 2: Seleção ──────────────────────────────────── */
function Selecao({
  nomeUsuario,
  categoria, setCategoria,
  modo, setModo,
  indice, setIndice,
  onContinuar,
}: {
  nomeUsuario: string;
  categoria: Categoria; setCategoria: (c: Categoria) => void;
  modo: Modo;           setModo: (m: Modo) => void;
  indice: number;       setIndice: (i: number) => void;
  onContinuar: () => void;
}) {
  const planos = getPlanosCategoria(categoria);

  return (
    <div className="p-8">
      <div className="flex justify-center mb-5">
        <div className="w-24 h-14 relative">
          <Image src="/logo.png" alt="MP Consórcios" fill className="object-contain" />
        </div>
      </div>

      <p className="text-center text-sm mb-7" style={{ color: '#888' }}>
        Olá, <span className="font-semibold text-white">{nomeUsuario.split(' ')[0]}</span>! O que você deseja simular?
      </p>

      {/* Categoria */}
      <div className="mb-5">
        <p className="text-xs font-medium mb-2 tracking-wide" style={{ color: '#666' }}>Tipo de consórcio</p>
        <div className="flex gap-2">
          {CATEGORIAS.map(({ valor, label, Icon }) => {
            const ativo = categoria === valor;
            return (
              <button key={valor} onClick={() => { setCategoria(valor); setIndice(0); }}
                className="flex-1 py-3 rounded-xl text-xs font-semibold transition-all border flex flex-col items-center gap-1.5"
                style={ativo
                  ? { background: 'linear-gradient(135deg, #E2C05A, #C9A227)', borderColor: 'transparent', color: '#000' }
                  : { background: 'transparent', borderColor: '#2a2a2a', color: '#888' }}>
                <Icon size={16} strokeWidth={1.5} />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Toggle Parcela / Crédito */}
      <div className="mb-5">
        <p className="text-xs font-medium mb-2 tracking-wide" style={{ color: '#666' }}>Simular por</p>
        <div className="flex rounded-xl overflow-hidden p-0.5" style={{ background: '#1f1f1f', border: '1px solid #2a2a2a' }}>
          {(['parcela', 'credito'] as Modo[]).map((m) => (
            <button key={m} onClick={() => setModo(m)}
              className="flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all"
              style={modo === m
                ? { background: 'linear-gradient(135deg, #E2C05A, #C9A227)', color: '#000' }
                : { color: '#888' }}>
              {m === 'parcela' ? 'Parcela' : 'Crédito'}
            </button>
          ))}
        </div>
      </div>

      {/* Slider com label */}
      <div className="mb-7">
        <p className="text-xs font-medium mb-3 tracking-wide" style={{ color: '#666' }}>
          {modo === 'parcela' ? 'Valor da parcela' : 'Valor do crédito'}
        </p>
        <p className="font-serif text-3xl font-bold text-gold-gradient text-center mb-4">
          {modo === 'parcela' ? planos[indice].parcelaFormatada : formatarMoeda(planos[indice].credito)}
        </p>
        <input type="range" min={0} max={planos.length - 1} value={indice}
          onChange={(e) => setIndice(Number(e.target.value))} className="w-full"
          style={{ '--progress': `${planos.length > 1 ? (indice / (planos.length - 1)) * 100 : 0}%` } as React.CSSProperties}
        />
        <div className="flex justify-between text-[10px] mt-2" style={{ color: '#444' }}>
          <span>{modo === 'parcela' ? planos[0].parcelaFormatada : formatarMoeda(planos[0].credito)}</span>
          <span>{modo === 'parcela' ? planos[planos.length - 1].parcelaFormatada : formatarMoeda(planos[planos.length - 1].credito)}</span>
        </div>
      </div>

      <button onClick={onContinuar}
        className="w-full font-bold py-4 rounded-xl text-sm tracking-widest uppercase transition-all hover:opacity-90 active:scale-95"
        style={{ background: 'linear-gradient(135deg, #E2C05A 0%, #C9A227 50%, #A07D12 100%)', color: '#000' }}>
        Ver resultado →
      </button>
    </div>
  );
}

/* ── Etapa 3: Resultado ────────────────────────────────── */
function Resultado({
  nomeUsuario, categoria, modo, indice,
  onNovaSim,
}: {
  nomeUsuario: string;
  categoria: Categoria;
  modo: Modo;
  indice: number;
  onNovaSim: () => void;
}) {
  const planos     = getPlanosCategoria(categoria);
  const plano      = planos[indice];
  const labelCat   = { IMOVEL: 'Imóvel', AUTO: 'Automóvel', SERVICO: 'Serviço' }[categoria];

  return (
    <div className="p-8">
      <div className="flex justify-center mb-5">
        <div className="w-24 h-14 relative">
          <Image src="/logo.png" alt="MP Consórcios" fill className="object-contain" />
        </div>
      </div>

      <p className="text-center text-sm mb-6" style={{ color: '#888' }}>
        Simulação para <span className="font-semibold text-white">{nomeUsuario.split(' ')[0]}</span>
      </p>

      {/* Card resultado */}
      <div className="rounded-2xl p-5 mb-6 text-center"
        style={{ background: 'linear-gradient(135deg, #1a1400, #111)', border: '1px solid rgba(201,162,39,0.3)' }}>
        <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#555' }}>
          {modo === 'parcela' ? 'Parcela mensal' : 'Crédito total'}
        </p>
        <p className="font-serif text-5xl font-bold text-gold-gradient my-3">
          {modo === 'parcela' ? plano.parcelaFormatada : formatarMoeda(plano.credito)}
        </p>
        <p className="text-xs" style={{ color: '#555' }}>{labelCat} · {plano.prazo} parcelas</p>
      </div>

      {/* Detalhes */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { label: 'Crédito total', valor: formatarMoeda(plano.credito) },
          { label: 'Parcela mensal', valor: plano.parcelaFormatada },
          { label: 'Prazo', valor: `${plano.prazo} meses` },
          { label: 'Categoria', valor: labelCat },
        ].map((d) => (
          <div key={d.label} className="rounded-xl p-3 text-center"
            style={{ background: '#111', border: '1px solid #1e1e1e' }}>
            <p className="font-semibold text-white text-sm">{d.valor}</p>
            <p className="text-[10px] mt-0.5" style={{ color: '#444' }}>{d.label}</p>
          </div>
        ))}
      </div>

      <a href="https://wa.me/5527998989820" target="_blank" rel="noopener noreferrer"
        className="w-full font-bold py-4 rounded-xl text-sm tracking-widest uppercase transition-all hover:opacity-90 flex items-center justify-center gap-2 mb-3"
        style={{ background: 'linear-gradient(135deg, #E2C05A 0%, #C9A227 50%, #A07D12 100%)', color: '#000' }}>
        Falar com especialista
      </a>

      <button onClick={onNovaSim} className="w-full text-xs py-2 transition-colors" style={{ color: '#444' }}>
        Fazer nova simulação
      </button>
    </div>
  );
}

/* ── Componente raiz ───────────────────────────────────── */
export default function Simulator() {
  const [etapa, setEtapa]         = useState<Etapa>('form');
  const [nomeUsuario, setNome]    = useState('');
  const [categoria, setCategoria] = useState<Categoria>('IMOVEL');
  const [modo, setModo]           = useState<Modo>('parcela');
  const [indice, setIndice]       = useState(0);

  function handleFormSubmit(data: FormData) {
    setNome(data.nome);
    setEtapa('selecao');
  }

  function handleNovaSim() {
    setEtapa('selecao');
    setCategoria('IMOVEL');
    setModo('parcela');
    setIndice(0);
  }

  return (
    <div className="relative rounded-3xl overflow-hidden w-full max-w-sm mx-auto"
      style={{
        background: 'linear-gradient(160deg, #1a1a1a 0%, #111 60%, #0d0d0d 100%)',
        border: '1px solid rgba(201,162,39,0.2)',
        boxShadow: '0 0 60px rgba(201,162,39,0.12), 0 20px 60px rgba(0,0,0,0.6)',
      }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #C9A227, transparent)' }} />

      {etapa === 'form' && <FormCaptura onSubmit={handleFormSubmit} />}

      {etapa === 'selecao' && (
        <Selecao
          nomeUsuario={nomeUsuario}
          categoria={categoria} setCategoria={setCategoria}
          modo={modo}           setModo={setModo}
          indice={indice}       setIndice={setIndice}
          onContinuar={() => setEtapa('resultado')}
        />
      )}

      {etapa === 'resultado' && (
        <Resultado
          nomeUsuario={nomeUsuario}
          categoria={categoria}
          modo={modo}
          indice={indice}
          onNovaSim={handleNovaSim}
        />
      )}

      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #C9A227, transparent)' }} />
    </div>
  );
}
