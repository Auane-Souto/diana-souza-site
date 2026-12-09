# Diana Souza — Nail Designer

Site responsivo em Next.js + React + Tailwind CSS + Framer Motion, com formulário de solicitação de agendamento, consulta de horários e integração com WhatsApp.

## Executar localmente

1. Instale Node.js 18.17+.
2. Na pasta do projeto, execute `npm install`.
3. Copie `.env.example` para `.env.local` e preencha a URL e a chave `service_role` do Supabase.
4. Execute o SQL de `supabase/schema.sql` no SQL Editor do projeto Supabase.
5. Ajuste horários e durações em `lib/booking-config.ts`.
6. Execute `npm run dev` e acesse http://localhost:3000.

## Configuração obrigatória antes de publicar

- Criar um projeto Supabase e preencher URL e chave `service_role` em `.env.local`.
- Ajustar `BUSINESS_HOURS`, `SERVICES[].duration` e `SLOT_INTERVAL_MINUTES` em `lib/booking-config.ts` para a agenda real.
- O fluxo registra pedidos como `pending`. A tela orienta a cliente a enviar os dados pelo WhatsApp para combinar a confirmação.
- As consultas e gravações usam a chave `service_role` somente nas rotas do servidor; ela nunca deve ser exposta no navegador. O SQL ativa RLS sem políticas públicas e inclui uma restrição para impedir sobreposição de horários. Antes de publicar, implemente rate limiting e proteção anti-spam.

## WhatsApp

Número configurado: `5583986550542`. Altere `NEXT_PUBLIC_WHATSAPP_NUMBER` se necessário.

## Identidade visual

O logo enviado foi preservado em `public/logo-diana.webp`. Paleta: rosa claro `#F8E5E8`, rosa floral `#F5B5C8`, pink `#C2185B`, bordô `#8B1E3F`, dourado `#D4A017`, creme pérola `#FFF8F5`.
