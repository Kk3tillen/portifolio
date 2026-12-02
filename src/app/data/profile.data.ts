export interface Profile {
  name: string;
  role: string;
  roleHighlight: string;
  summary: string;
  email: string;
  resumeUrl: string;
  github: string;
  linkedin: string;
  /** Link do Currículo Lattes — exigido no edital. Deixe vazio para ocultar. */
  lattes: string;
}

export const PROFILE: Profile = {
  name: 'Kézia Ketillen',
  role: 'Desenvolvedora',
  roleHighlight: 'Fullstack & Mobile.',
  summary:
    'Graduanda em Tecnologia da Informação na UFRN/IMD e desenvolvedora mobile na Gertec. ' +
    'Construo aplicações web com Angular e React, APIs REST com Spring Boot e Node.js, ' +
    'e trabalho com Docker, Git e CI no GitHub Actions em times ágeis.',
  email: 'kketillen4@gmail.com',
  resumeUrl: 'assets/curriculo-kezia-ketillen.pdf',
  github: 'https://github.com/Kk3tillen',
  linkedin: 'https://www.linkedin.com/in/k%C3%A9zia-ketillen-santos-lima-798070242/',
  lattes: ''
};
