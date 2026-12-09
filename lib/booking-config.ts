export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5583986550542';

// CONFIGURE estes horários conforme a agenda real da Diana.
// 0 = domingo, 1 = segunda ... 6 = sábado.
export const BUSINESS_HOURS: Record<number, { start: string; end: string } | null> = {
  0: null,
  1: { start: '09:00', end: '18:00' },
  2: { start: '09:00', end: '18:00' },
  3: { start: '09:00', end: '18:00' },
  4: { start: '09:00', end: '18:00' },
  5: { start: '09:00', end: '18:00' },
  6: { start: '09:00', end: '16:00' },
};

// Durações iniciais editáveis. Ajuste para o tempo real de cada procedimento.
export const SERVICES = [
  { id: 'tradicional', name: 'Manicure / Pedicure Tradicional', duration: 60, description: 'Cuidado clássico para mãos e pés.' },
  { id: 'gel', name: 'Esmaltação em Gel', duration: 90, description: 'Brilho intenso e acabamento duradouro.' },
  { id: 'clareamento', name: 'Clareamento de Pele', duration: 60, description: 'Cuidado estético com atenção individual.' },
  { id: 'spa', name: 'Spa dos Pés', duration: 60, description: 'Um momento de cuidado e relaxamento.' },
] as const;

export const SLOT_INTERVAL_MINUTES = 30;
