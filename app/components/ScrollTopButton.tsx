'use client';

interface Props {
  label?: string;
}

export default function ScrollTopButton({ label = 'Simular Agora — Grátis' }: Props) {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="inline-block font-bold py-4 px-10 rounded-xl text-sm tracking-widest uppercase transition-all hover:opacity-90 active:scale-95 cursor-pointer"
      style={{
        background: 'linear-gradient(135deg, #E2C05A 0%, #C9A227 50%, #A07D12 100%)',
        color: '#000',
        boxShadow: '0 0 40px rgba(201,162,39,0.3)',
      }}
    >
      {label}
    </button>
  );
}
