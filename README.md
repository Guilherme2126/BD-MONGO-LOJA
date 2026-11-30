# AV2 — Projeto Final de Banco de Dados NoSQL

## Cenário escolhido
**Opção C — E-Commerce de Tecnologia e Hardware**

O projeto modela um sistema de loja de informática chamado `LojaTecnologiaDB`, com duas coleções principais:

- `produtos`: catálogo de notebooks, periféricos, monitores, componentes e armazenamento.
- `pedidos`: pedidos concluídos, cancelados ou em processamento, incluindo dados incorporados do cliente e itens da compra.

## Arquitetura e justificativa NoSQL

O MongoDB foi escolhido por oferecer **flexibilidade de esquema** e boa capacidade de evolução. Os produtos possuem atributos técnicos diferentes — por exemplo, resolução em monitores, memória VRAM em placas de vídeo e garantia em SSD — sem a necessidade de uma tabela fixa com várias colunas opcionais ou tabelas técnicas excessivas.

Os documentos incorporados permitem guardar o cliente dentro do pedido e cada item dentro de um array próprio. Isso reduz consultas entre tabelas e atende bem ao padrão de leitura usado pela loja.

Em um banco relacional tradicional, seriam necessárias tabelas adicionais e joins para relacionar pedido, cliente e itens. No modelo NoSQL, o documento representa melhor o pedido como unidade de negócio e permite escalar horizontalmente as coleções e seus documentos conforme o volume da aplicação cresce.

## Arquivos

- `Loja_Guilherme.mongodb.js`: script completo das quatro etapas obrigatórias.
- `README.md`: documentação do cenário e justificativa arquitetural.

## Execução

Abra o arquivo `.mongodb.js` no VS Code com a extensão MongoDB e execute todo o script no Playground conectado ao MongoDB. O script utiliza `drop()` nas coleções para permitir repetição limpa da execução. 

## Requisitos contemplados

1. Banco dedicado, duas coleções, uso de `insertOne()` e `insertMany()`, documentos incorporados e arrays.
2. Consultas com `$gt`, `$in` e projeção no `find()`.
3. Operações `updateOne`, `updateMany`, `$set`, `$push` e `deleteOne` com filtro seguro.
4. Dois pipelines com `$match`, `$group`, `$sum`, `$avg`, `$sort` e `$project`.
