 Site do Luigi — GitHub Pages

## Publicar

1. Entre no GitHub e crie um repositório público, por exemplo `site-luigi`.
2. Extraia este ZIP no seu computador.
3. No repositório, clique em **Add file → Upload files** e envie `index.html`, as pastas `css` e `js`, e `.nojekyll` diretamente para a raiz. Não envie o ZIP nem uma pasta envolvendo esses arquivos. Confirme em **Commit changes**.
   - Se `.nojekyll` não aparecer no seu computador, crie-o no GitHub em **Add file → Create new file**, usando `.nojekyll` como nome e deixando o conteúdo vazio, e confirme.
4. Abra **Settings → Pages**.
5. Em **Build and deployment**, escolha **Deploy from a branch**.
6. Selecione a branch que recebeu os arquivos (normalmente `main`) e a pasta **/(root)**. Clique em **Save**.
7. Aguarde a publicação. O endereço aparecerá nessa mesma página; geralmente segue o formato `https://SEU-USUARIO.github.io/site-luigi/`.

## Estrutura

- `index.html` — página principal.
- `css/style.css` — aparência.
- `js/main.js` — menu, diagnóstico e links de WhatsApp.
- `.nojekyll` — desativa o processamento Jekyll.

Os caminhos de CSS e JavaScript são relativos, por isso funcionam também quando o site está numa subpasta do GitHub Pages. Não há instalação nem compilação.

## Antes de divulgar

Ainda existem campos entre colchetes no site: duração das aulas, formas de pagamento, confirmação da conversa inicial gratuita, depoimentos reais e dado de carreira com fonte. Confirme ou remova esses campos antes de divulgar. O pacote preserva o conteúdo atual, sem inventar informações.

## Alterações futuras

Para atualizar o site no GitHub Pages, envie novamente os arquivos alterados ao repositório e confirme as mudanças. Este pacote não configura sincronização automática com o Lovable.

As fontes são carregadas pelo Google Fonts; sem conexão com esse serviço, o navegador usa fontes alternativas. O contato abre WhatsApp ou o aplicativo de e-mail do visitante.
