export type Categoria = 'IMOVEL' | 'AUTO' | 'SERVICO';

export interface PlanoConsorcio {
  tipo: Categoria;
  credito: number;
  parcela: number;
  parcelaFormatada: string;
  prazo: number;
}

export const planos: PlanoConsorcio[] = [
  // IMÓVEL
  { tipo: 'IMOVEL', credito: 100000, parcela: 341.50, parcelaFormatada: 'R$ 341,50', prazo: 180 },
  { tipo: 'IMOVEL', credito: 120000, parcela: 409.80, parcelaFormatada: 'R$ 409,80', prazo: 180 },
  { tipo: 'IMOVEL', credito: 150000, parcela: 512.25, parcelaFormatada: 'R$ 512,25', prazo: 180 },
  { tipo: 'IMOVEL', credito: 180000, parcela: 614.70, parcelaFormatada: 'R$ 614,70', prazo: 180 },
  { tipo: 'IMOVEL', credito: 200000, parcela: 615.00, parcelaFormatada: 'R$ 615,00', prazo: 200 },
  { tipo: 'IMOVEL', credito: 250000, parcela: 768.75, parcelaFormatada: 'R$ 768,75', prazo: 200 },
  { tipo: 'IMOVEL', credito: 300000, parcela: 922.50, parcelaFormatada: 'R$ 922,50', prazo: 200 },
  { tipo: 'IMOVEL', credito: 350000, parcela: 1076.25, parcelaFormatada: 'R$ 1.076,25', prazo: 200 },
  { tipo: 'IMOVEL', credito: 400000, parcela: 1230.00, parcelaFormatada: 'R$ 1.230,00', prazo: 200 },
  { tipo: 'IMOVEL', credito: 500000, parcela: 1397.50, parcelaFormatada: 'R$ 1.397,50', prazo: 220 },
  { tipo: 'IMOVEL', credito: 600000, parcela: 1677.00, parcelaFormatada: 'R$ 1.677,00', prazo: 220 },
  { tipo: 'IMOVEL', credito: 700000, parcela: 1956.50, parcelaFormatada: 'R$ 1.956,50', prazo: 220 },
  { tipo: 'IMOVEL', credito: 800000, parcela: 2236.00, parcelaFormatada: 'R$ 2.236,00', prazo: 220 },
  // AUTO
  { tipo: 'AUTO', credito: 65349, parcela: 379.03, parcelaFormatada: 'R$ 379,03', prazo: 100 },
  { tipo: 'AUTO', credito: 76241, parcela: 442.20, parcelaFormatada: 'R$ 442,20', prazo: 100 },
  { tipo: 'AUTO', credito: 87133, parcela: 505.38, parcelaFormatada: 'R$ 505,38', prazo: 100 },
  { tipo: 'AUTO', credito: 98024, parcela: 568.54, parcelaFormatada: 'R$ 568,54', prazo: 100 },
  { tipo: 'AUTO', credito: 100000, parcela: 483.40, parcelaFormatada: 'R$ 483,40', prazo: 120 },
  { tipo: 'AUTO', credito: 120000, parcela: 580.08, parcelaFormatada: 'R$ 580,08', prazo: 120 },
  { tipo: 'AUTO', credito: 130000, parcela: 628.42, parcelaFormatada: 'R$ 628,42', prazo: 120 },
  { tipo: 'AUTO', credito: 140000, parcela: 676.76, parcelaFormatada: 'R$ 676,76', prazo: 120 },
  // SERVIÇO
  { tipo: 'SERVICO', credito: 10000, parcela: 282.76, parcelaFormatada: 'R$ 282,76', prazo: 48 },
  { tipo: 'SERVICO', credito: 11000, parcela: 311.04, parcelaFormatada: 'R$ 311,04', prazo: 48 },
  { tipo: 'SERVICO', credito: 12000, parcela: 339.32, parcelaFormatada: 'R$ 339,32', prazo: 48 },
  { tipo: 'SERVICO', credito: 13000, parcela: 367.59, parcelaFormatada: 'R$ 367,59', prazo: 48 },
  { tipo: 'SERVICO', credito: 14000, parcela: 395.87, parcelaFormatada: 'R$ 395,87', prazo: 48 },
  { tipo: 'SERVICO', credito: 15000, parcela: 424.14, parcelaFormatada: 'R$ 424,14', prazo: 48 },
  { tipo: 'SERVICO', credito: 16000, parcela: 452.42, parcelaFormatada: 'R$ 452,42', prazo: 48 },
  { tipo: 'SERVICO', credito: 17000, parcela: 480.70, parcelaFormatada: 'R$ 480,70', prazo: 48 },
  { tipo: 'SERVICO', credito: 18000, parcela: 508.97, parcelaFormatada: 'R$ 508,97', prazo: 48 },
  { tipo: 'SERVICO', credito: 19000, parcela: 537.25, parcelaFormatada: 'R$ 537,25', prazo: 48 },
  { tipo: 'SERVICO', credito: 20000, parcela: 565.53, parcelaFormatada: 'R$ 565,53', prazo: 48 },
];

export function formatarMoeda(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function getPlanosCategoria(tipo: Categoria): PlanoConsorcio[] {
  return planos.filter((p) => p.tipo === tipo);
}
