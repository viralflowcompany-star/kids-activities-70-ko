# Brein in Actie – 70 printbare activiteiten voor kinderen + 3 bonussen

Landing page clonada e traduzida pelo Clonador de LP.

| | |
|---|---|
| Origem | https://70-speelse-en-leerzame-activiteiten-voor-kinderen.pages.dev/ |
| Idioma | nl → ko-KR |
| Gerada em | 11/12/2026 |
| Custo do job | US$ 0.66 |

## Como este projeto funciona

HTML, CSS e JavaScript estáticos. Abrir o `index.html` já mostra a página, e
não há build.

**Publicar não é copiar a pasta.** Esta entrega publica pelo repositório: o
`AGENTS.md`, ao lado deste arquivo, diz como a página vai ao ar e o que fazer
quando o envio é recusado. Leia-o antes de publicar de qualquer outra maneira —
um envio por fora cria uma segunda verdade, e a do repositório volta no próximo
envio de qualquer pessoa.

**Não converta para React, Vue ou outro framework.** O JavaScript aqui foi
escrito para reproduzir os comportamentos medidos na página original —
carrossel, faixa deslizante, FAQ, contador, pixel de rastreamento. Converter é
o que costuma derrubar esses detalhes sem ninguém perceber.

## Pendências

- Referência quebrada em index.html: assets/fonts/QGYvz_MVcBeNP4NJuktqQ4E-feaf43.woff2
- Referência quebrada em index.html: assets/fonts/QGYvz_MVcBeNP4NJtEtq-973124.woff2
- Referência quebrada em index.html: assets/fonts/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko70yyygA-f7a01d.woff2
- Referência quebrada em index.html: assets/fonts/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko50yyygA-8202b6.woff2
- Referência quebrada em index.html: assets/fonts/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko40yyygA-5d8873.woff2
- Referência quebrada em index.html: assets/fonts/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko20yw-d4d84d.woff2
- Bloco invisível no clone (div#faq-answer-1.px-5 pb-5 text-.m ): "결제 직후 '두뇌 액션 놀이'와 3가지 보너스를 다운로드할 수 있는 링크가 이메일로 즉시 발송됩니다."
- Bloco invisível no clone (div#faq-answer-2.px-5 pb-5 text-.m ): "아닙니다. 아이의 속도에 맞춰 하루에 2~3장씩 인쇄하실 수 있습니다. 파일은 휴대폰이나 컴퓨터에 영구 소장"
- Bloco invisível no clone (div#faq-answer-3.px-5 pb-5 text-.m ): "4~8세 아이들의 발달 단계에 맞춰 특별히 제작되었습니다. 생생한 일러스트, 큼직한 글씨, 그리고 아이들의 "
- Bloco invisível no clone (div#faq-answer-4.px-5 pb-5 text-.m ): "아닙니다. '두뇌 액션 놀이'는 아이의 발달, 소근육 운동 및 집중력 향상을 돕는 교육 자료입니다. 스마트폰"
- Bloco invisível no clone (div#faq-answer-5.px-5 pb-5 text-.m ): "아닙니다. 아이를 위한 70페이지의 활동지만 인쇄하시면 됩니다. 3가지 보너스는 스마트폰, 태블릿, 컴퓨터에"
- Bloco invisível no clone (div#faq-answer-6.px-5 pb-5 text-.m ): "30일 100% 환불 보장이 제공됩니다. 자료가 아이와 맞지 않나요?  upport@digital elect"
- Comportamento sem funcionar: accordion em "#root > div:nth-of-type(1) > section:nth-of-type(9) > div:nth-of-type(1) > div:nth-of-type(2)" — Não existe cabeçalho clicável para abrir o item.
- "부모님들이 자주 묻는 질문" não abre como no original: abre menos que no original: lá 3 de 3 abriam, aqui 0 de 1 — #root > div:nth-of-type(1) > section:nth-of-type(9) > div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(1): page.evaluate: TypeError: Cannot read properties of undefined (reading 'estado').

## Estrutura

- `index.html` — a página
- `assets/` — imagens, CSS e o JavaScript dos comportamentos
- `docs/RELATORIO.html` — relatório completo do job: verificações, imagens e correções
