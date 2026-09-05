export interface DesignItem {
  title: string;
  description: string;
  // Link "Compartilhar > Copiar link do embed" do Figma (formato embed)
  figmaEmbedUrl: string;
  // Opcional: link direto (nao-embed) para "abrir no Figma" enquanto o embed nao esta configurado
  externalUrl?: string;
  tags: string[];
}

// ============================================================
// COMO ADICIONAR UM DESIGN SEU DO FIGMA:
// 1. Abra o arquivo no Figma > botao "Share" > "Copy link"
// 2. Transforme o link normal em link de embed assim:
//    de:   https://www.figma.com/file/ABC123/Meu-Projeto
//    para: https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/file/ABC123/Meu-Projeto
// 3. Cole o resultado em figmaEmbedUrl abaixo.
// 4. Duplique o bloco { ... } para cada novo design.
// ============================================================
export const DESIGNS: DesignItem[] = [
  {
    title: 'Acesso Remoto — Gertec',
    description:
      'Protótipo de interface para acesso remoto de dispositivos, desenvolvido no Figma.',
    figmaEmbedUrl:
      'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2Fk2qNBFJ36UY35nkhA4XFaQ%2FAcesso-Remoto---Gertec%3Fnode-id%3D0-1%26p%3Df%26t%3D3SXdnE5897VZjfKu-0%26scaling%3Dscale-down%26content-scaling%3Dfixed%26page-id%3D0%253A1',
    externalUrl:
      'https://www.figma.com/proto/k2qNBFJ36UY35nkhA4XFaQ/Acesso-Remoto---Gertec?node-id=0-1&p=f&t=3SXdnE5897VZjfKu-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
    tags: ['UI/UX', 'Protótipo', 'Figma']
  },
  {
    title: 'SabeTudo',
    description:
      'Protótipo interativo de aplicativo desenhado no Figma.',
    figmaEmbedUrl:
      'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F9LgHcM4T8r6NST5o8UpdZS%2FSabeTudo%3Fnode-id%3D48-66',
    externalUrl: 'https://www.figma.com/proto/9LgHcM4T8r6NST5o8UpdZS/SabeTudo?node-id=48-66',
    tags: ['UI/UX', 'Protótipo', 'Figma']
  },
  {
    title: 'Inspirarq',
    description:
      'Protótipo de interface desenhado no Figma.',
    figmaEmbedUrl:
      'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FV4Hp0GSX76tMy5Z6lLBxUu%2FUntitled%3Fnode-id%3D114-4957%26p%3Df%26t%3DSO9VdxDYCdMlFaA3-0%26scaling%3Dscale-down%26content-scaling%3Dfixed%26page-id%3D0%253A1',
    externalUrl:
      'https://www.figma.com/proto/V4Hp0GSX76tMy5Z6lLBxUu/Untitled?node-id=114-4957&p=f&t=SO9VdxDYCdMlFaA3-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
    tags: ['UI/UX', 'Protótipo', 'Figma']
  },
  {
    title: 'Suricato',
    description:
      'Design de interface da plataforma web Suricato, feito no Figma.',
    figmaEmbedUrl:
      'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fdesign%2FkP1AIb4EWJjhM3YvNUO3zn%2FSuricato%3Fm%3Dauto%26t%3DRGhpUhjCYeOcvlC6-6',
    externalUrl: 'https://www.figma.com/design/kP1AIb4EWJjhM3YvNUO3zn/Suricato?m=auto&t=RGhpUhjCYeOcvlC6-6',
    tags: ['UI/UX', 'Design', 'Figma']
  }
];
