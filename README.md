# Setup Nômade

Hub/portfólio vivo do stack usado na prática para viver e trabalhar de qualquer lugar: dinheiro, pagamentos, cripto, IA, produtividade, infraestrutura digital e viagem.

A raiz (`index.html`) é editorial/comercial e explica **o que é usado, para quê, quando faz sentido e quais links são de afiliado**. Ela não é uma lista genérica de apps e não deve virar um catálogo orientado por comissão.

## Arquitetura de produto

- `/` — **Setup Nômade**: hub principal do stack real.
- `/setup-viagem.html` — **Setup de viagem**: fluxo guiado que antes ocupava a raiz; monta camadas de pagamento para uma viagem específica.
- `config.js` + `js/flow*.js` — configuração e motor da ferramenta de viagem.

## Regras editoriais

1. Só incluir ferramenta com função clara no setup ou contexto real de uso/teste.
2. Marcar links de indicação/afiliado de forma explícita e usar `rel="sponsored"` quando aplicável.
3. **Não inventar nem pesquisar um referral novo só para preencher a página.** O link afiliado precisa já estar publicado/documentado no ecossistema DLT Academy ou ser fornecido/confirmado diretamente pelo operador.
4. Quando existir divergência entre planejamento e produção, priorizar o link efetivamente publicado e vigente; registrar a inconsistência para revisão em vez de criar uma terceira versão.
5. Afiliado não determina ranking. Alternativas sem comissão devem aparecer quando fizerem mais sentido.
6. Não prometer taxas, cashback, cobertura ou benefícios sem conferir as condições vigentes.
7. Organizar por problema resolvido, não por empresa.
8. A página deve continuar útil mesmo que todos os CTAs afiliados sejam removidos.

## Referrals em uso

A home reutiliza somente links já documentados no ecossistema DLT. Em especial, o referral atual da **Revolut** foi recuperado do CTA publicado em `dltacademy.github.io/blog/arq-saques-exterior/index.html`, atualizado em agosto de 2026:

- Revolut: `https://revolut.com/referral/?referral-code=tiago327k!DEC1-26-AR-BR-CC-CTL-BR-H3&geo-redirect`
- ether.fi Cash: `https://www.ether.fi/@e155ee95`
- ARQ: `https://www.arqfinance.com/referrals/arr?referralCode=tiagohyd_7ts&pid=referral&c=arr&is_retargeting=true`
- Wise: `https://wise.com/invite/irhc/tiagon100`
- Bybit: `https://www.bybit.com/invite?ref=O0YDQDM`
- Binance: `https://www.binance.com/register?ref=BOSS2026`
- Trip.com: `https://br.trip.com/sale/w/4283/referee.html?locale=pt-BR&referCode=SS9E15` (código **SS9E15**, que precisa aparecer na página: é ele que dá direito aos cupons)
- Airalo: `https://airalo.tpk.ro/kvFaPeP5` (Travelpayouts ID 822217 / Projeto 617174)
- Klook: `https://klook.tpk.ro/d47rfiwg` (Travelpayouts ID 822217 / Projeto 617174)
- TopCashback: `https://www.topcashback.com/ref/member1244137676106`
- OpenCode Go: `https://opencode.ai/go?ref=F40FSZH905`

## Promessas nos CTAs

Os botões de indicação podem exibir o benefício publicado pelo programa (ex.: "Criar conta no ARQ e conferir os US$ 10", "Cashback vitalício nas taxas spot"). Regras:

1. A promessa tem que existir em peça publicada do ecossistema (artigo/guia/`data-verified-at`) ou ser confirmada pelo operador — nunca inventada para o botão.
2. Sempre com o qualificador real: valor sob condição ("após US$ 150 em gastos elegíveis"), escopo ("compras elegíveis", "taxas spot"), público ("contas novas e elegíveis").
3. O botão usa verbo de conferência quando a condição pode ter mudado ("conferir", "ativar"), e a página deixa claro que benefícios e prazos podem mudar.
4. Se a condição expirar, atualizar o botão e a fonte canônica na mesma revisão.

Se um desses links mudar, atualizar a fonte canônica e esta lista na mesma revisão para evitar versões concorrentes.

## Versões em inglês e espanhol

`/en/` e `/es/` são geradas a partir do `index.html` em português por `scripts/gerar_idiomas.py`:

```bash
python3 scripts/gerar_idiomas.py .
```

O script usa a mesma estrutura e os mesmos links e muda o texto por uma tabela de tradução. Nas versões estrangeiras:
- a seção de ferramentas da DLT sai, porque é em português e pensada para o Brasil;
- os links para guias em português também saem;
- a Revolut aparece como conta para residentes no Brasil;
- os eventos de clique ganham o sufixo do idioma (`_en`, `_es`), para medir quem chega de fora.

Depois de mudar o texto em português, rode o script de novo. Se um trecho traduzido mudou, o script para e mostra qual foi: atualize a tradução na tabela e rode outra vez.

## Desenvolvimento

Página estática, zero backend e zero build. Para testar localmente:

```bash
python3 -m http.server 8000
```

Antes de publicar mudanças no fluxo de viagem, executar `python3 security_check.py .` e `node --check` nos arquivos JS. `SECURITY_BASELINE.md` e `CONVERSION_FRAMEWORK.md` continuam normativos para módulos interativos e ofertas.

## Domínio

URL canônica: `https://setup-nomade.dlt.academy/`.

O projeto pertence ao ecossistema DLT Academy, mas o Setup Nômade deve manter identidade de produto própria: um ponto único para descobrir e entender o stack utilizado na prática.
