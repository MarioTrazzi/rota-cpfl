# Rota CPFL – Monte Aprazível

App do técnico: 42 notificações CPFL (08 e 09/12/2026), rota otimizada, mapa com ruas, GPS, fotos da inspeção e envio da regularização pelo WhatsApp (para (17) 99708-2144).

Login: **tecnico**  ·  Senha: **genesys2026**
(Para trocar: variáveis de ambiente APP_USER e APP_PASS no painel da hospedagem, e publicar de novo.)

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
