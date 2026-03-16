import { type LucideIcon } from 'lucide-react';

interface Props {
  Icon: LucideIcon;
  titulo: string;
  descricao: string;
}

export default function ConquistaCard({ Icon, titulo, descricao }: Props) {
  return (
    <div className="conquista-card rounded-2xl p-6 transition-all duration-300">
      <span className="conquista-icon inline-flex items-center justify-center w-11 h-11 rounded-xl mb-5 transition-all duration-300">
        <Icon size={20} strokeWidth={1.5} className="conquista-icon-svg transition-colors duration-300" />
      </span>
      <h3 className="font-semibold text-white text-base mb-2">{titulo}</h3>
      <p className="text-sm leading-relaxed" style={{ color: '#666' }}>{descricao}</p>
    </div>
  );
}
