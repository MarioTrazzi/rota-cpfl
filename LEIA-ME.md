# Rota CPFL – Monte Aprazível

App do técnico: 42 notificações CPFL (08 e 09/12/2026), rota otimizada, mapa com ruas, GPS, fotos da inspeção CPFL e **fotos da regularização direto na nuvem** (botões "Tirar Fotos" e "Finalizar" em cada notificação). Relatório para responder a CPFL em `relatorio.html` (botão "Relatório p/ CPFL" no topo).

Login: **tecnico**  ·  Senha: **genesys2026**
(Para trocar: variáveis de ambiente APP_USER e APP_PASS no painel da hospedagem, e publicar de novo.)

## Fotos na nuvem — configurar UMA vez na Vercel
1. Abra o projeto **rota-cpfl** em vercel.com → aba **Storage** → **Create** → **Blob**.
2. Escolha acesso **Private** (as fotos só abrem com a senha do site) e conecte ao projeto rota-cpfl.
   Isso cria sozinho a variável `BLOB_READ_WRITE_TOKEN`.
   (Se criar como Public, adicione também a variável `BLOB_ACCESS=public`.)
3. Publique de novo (passo abaixo). Pronto: o topo do app mostra "☁ Tudo salvo na nuvem".

Como funciona no celular do técnico:
- Em cada notificação: **Tirar Fotos** (abre a câmera; toque de novo para cada foto) → **Finalizar**.
- Cada foto é reduzida (máx. 1600 px) e carimbada com nº da notificação, data/hora e GPS.
- Sem sinal? As fotos ficam guardadas no celular e sobem sozinhas quando a internet voltar.
- Para apagar uma foto: toque nela → "Apagar foto" (toque duas vezes).

Relatório (relatorio.html): resumo das 42 + uma página por notificação com texto de resposta,
fotos do depois (regularização) e do antes (CPFL). "Imprimir / salvar PDF" gera tudo;
"Imprimir / PDF só desta notificação" gera um PDF por notificação para anexar na resposta à CPFL.

## Publicar na Vercel (recomendado)
1. Instale o Node.js (nodejs.org) se ainda não tiver.
2. Descompacte esta pasta, abra o terminal dentro dela e rode:
   npx vercel login
   npx vercel --prod
3. Aceite as perguntas padrão (Enter). No fim aparece o endereço, ex.: https://rota-cpfl.vercel.app
4. Abra o endereço no celular: deve pedir usuário e senha.

## Publicar no Netlify
1. Na pasta, rode:
   npx netlify-cli login
   npx netlify-cli deploy --prod --dir .
   (Arrastar a pasta no Netlify Drop NÃO ativa a senha — use o comando acima.)

## Observações
- O GPS só funciona em endereço https (Vercel/Netlify já são).
- O que o técnico marca como feito fica salvo no celular dele.
- O link é protegido por senha, mas não divulgue: o conteúdo é de uso interno CPFL.
