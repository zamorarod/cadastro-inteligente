# Cadastro Inteligente

App de campo para equipes técnicas, leituristas e técnicos de campo da Sabesp apontarem, com foto e GPS, o que está fora do lugar num imóvel. Uso interno.

**Versão 1.0, em demonstração:** nada é gravado nem enviado. Serve para avaliar telas, perguntas e roteiro de fotos.

App: https://zamorarod.github.io/cadastro-inteligente/

## Três módulos

| Módulo | Para quê | Protocolo |
|---|---|---|
| Obra em construção | Virada do cadastro de obra para residencial | EMP-AAAA-NNNNNN |
| Hidrômetro ou ligação | Suspeita de fraude: sem hidrômetro, by pass, lacre violado, ímã, cúpula perfurada, parado, invertido, religado sem ordem | FRA-AAAA-NNNNNN |
| Uso do imóvel | Cadastro de economias: comércio, uso misto, mais unidades do que o cadastro mostra | ECO-AAAA-NNNNNN |

## Como funciona

1. **O que você encontrou?** Um toque escolhe o módulo.
2. **Perguntas rápidas**, só em toques. O campo descreve o que vê; a comparação com o cadastro é feita depois, no escritório.
3. **Fotos** com data, hora e posição gravadas. O roteiro muda conforme as respostas (por exemplo, sem hidrômetro pede a foto do cavalete).
4. **Local e identificação**, com detecção da Unidade de Negócio.
5. **Recibo** com o atalho "Viu mais alguma coisa neste imóvel?", que abre outro módulo já com local, hidrômetro e identificação preenchidos e liga os protocolos.

No módulo de fraude, o app orienta a não mexer no cavalete nem discutir com o morador, e aceita o registro sem foto de perto quando não for seguro.

## Próximos passos

- Validar perguntas e opções com o gestor.
- Ligar cada módulo ao seu fluxo no Power Automate e à sua lista no SharePoint (Fraude com acesso restrito).
