# Cadastro Inteligente

App de campo para equipes técnicas, leituristas e técnicos de campo da Sabesp apontarem, com foto e GPS, o que está fora do lugar num imóvel. Uso interno.

**Versão 1.1, em demonstração:** nada é gravado nem enviado. Serve para avaliar telas, perguntas e roteiro de fotos.

App: https://zamorarod.github.io/cadastro-inteligente/

## Quatro módulos

| Módulo | Para quê | Protocolo |
|---|---|---|
| Obra em construção | Virada do cadastro de obra para residencial | EMP-AAAA-XXXXXX |
| Hidrômetro ou ligação | Suspeita de fraude ou anomalia de medição: sem hidrômetro, by-pass, lacre violado, ímã, cúpula perfurada, parado, invertido, religado sem ordem, derivação para outro imóvel | FRA-AAAA-XXXXXX |
| Uso do imóvel | Cadastro de economias: comércio, uso misto, mais unidades do que o cadastro mostra | ECO-AAAA-XXXXXX |
| Fonte alternativa | Poço, caminhão pipa, chuva ou reúso: água que vira esgoto sem passar pelo hidrômetro | FON-AAAA-XXXXXX |

O protocolo tem sempre 15 caracteres. Os 6 finais são sorteados (letras e números, sem 0, O, 1 e I, que se confundem). Ele nasce quando o módulo é escolhido e nunca muda, nem quando o envio é repetido.

## Como funciona

1. **O que você encontrou?** Um toque escolhe o módulo.
2. **Perguntas rápidas**, só em toques. O campo descreve o que vê; a comparação com o cadastro é feita depois, no escritório.
3. **Fotos** com data, hora, módulo e GPS com precisão gravados na imagem. O roteiro muda conforme as respostas (por exemplo, by-pass torna obrigatória a foto da tubulação). Foto vinda da galeria sai marcada como "foto importada".
4. **Local, número da fachada e identificação**, com detecção da Unidade de Negócio.
5. **Recibo** com o atalho "Viu mais alguma coisa neste imóvel?", que abre outro módulo já com local, número, hidrômetro e identificação preenchidos e liga os protocolos.

No módulo Hidrômetro ou ligação, o app orienta a não mexer no cavalete nem discutir com o morador, e aceita o registro sem foto de perto quando não for seguro.

## Feito para o campo

- **Não perde o que foi feito:** se o celular fechar a página ao abrir a câmera, o apontamento volta de onde parou (vale por 3 dias).
- **Sem sinal:** o apontamento fica guardado no aparelho e sai sozinho quando o sinal voltar, com o app aberto. Tenta de novo depois de 1, 5, 15 e 60 minutos e segue de hora em hora, sem desistir.
- **Botão voltar do celular** navega entre as etapas em vez de fechar o app.
- **Funciona sem internet** depois da primeira visita (o mapa, só nas regiões já vistas).
- **Meus apontamentos:** os últimos 40 protocolos do aparelho, com a situação de cada um. Nos de suspeita de fraude, o endereço não fica guardado no aparelho.

## Contrato com o Power Automate (para quando os fluxos forem ligados)

- Um fluxo por módulo. Preencher a URL em `FLUXOS` no início do script. Fora da demonstração, só aparecem os módulos com fluxo ligado.
- **O fluxo precisa ser idempotente por protocolo:** se o protocolo já existir na lista, responder 200 sem gravar de novo. O app reenvia o mesmo protocolo quando não recebe resposta.
- Respostas 2xx: gravado. 408, 429, 5xx ou sem resposta: o app guarda na fila e reenvia. Outros 4xx: recusa (o app avisa e, na fila, para depois de 3 recusas e pede ação da pessoa).
- Campos sem GPS vão como 0, nunca nulos. `localFonte` diz se o local veio do GPS ou do pino.
- Campos de apoio à triagem e à medição: `natureza` (Irregularidade ou Anomalia de medição, só no módulo Hidrômetro), `soRelato` (Fonte), `numeroImovel`, `semNumero`, `complemento`, `registradoEmISO`, `iniciadoEmISO`, `duracaoS`, `fotosImportadas`, `fotos[].origem`.

## Próximos passos

- Validar perguntas e opções com o gestor.
- Ligar cada módulo ao seu fluxo e à sua lista no SharePoint (Hidrômetro ou ligação com acesso restrito).
