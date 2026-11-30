// ================================================================
// AV2 — Projeto Final: Banco de Dados NoSQL
// Cenário C: E-Commerce de Tecnologia e Hardware
// Nome: Guilherme | Turma: 2ª Série EM — TI
// Ferramenta: MongoDB VS Code Playground (.mongodb.js)
// ================================================================

// Etapa 1 — Seleção/criação do banco dedicado
use("LojaTecnologiaDB");

// Limpa os dados anteriores para permitir execução repetida do script
// sem duplicar documentos.
db.produtos.drop();
db.pedidos.drop();

// Coleção 1: catálogo de produtos
// Requisito de inserção com insertOne()
db.produtos.insertOne({
  nome: "Notebook Gamer",
  categoria: "Notebooks",
  marca: "TechPro",
  preco: 5499.90,
  estoque: 12,
  ativo: true,
  especificacoes: {
    processador: "Ryzen 7",
    memoriaRAM: "16 GB",
    armazenamento: "1 TB SSD"
  },
  tags: ["gamer", "computador", "oferta"]
});

// Requisito de inserção em lote com insertMany()
db.produtos.insertMany([
  {
    nome: "Mouse Sem Fio",
    categoria: "Perifericos",
    marca: "Byte",
    preco: 159.90,
    estoque: 45,
    ativo: true,
    especificacoes: {
      conexao: "Bluetooth",
      dpi: 3200
    },
    tags: ["mouse", "sem fio"]
  },
  {
    nome: "Teclado Mecânico",
    categoria: "Perifericos",
    marca: "KeyMaster",
    preco: 399.90,
    estoque: 20,
    ativo: true,
    especificacoes: {
      tipo: "Mecânico",
      layout: "ABNT2",
      iluminacao: "RGB"
    },
    cores: ["preto", "cinza"]
  },
  {
    nome: "Monitor 27 Polegadas",
    categoria: "Monitores",
    marca: "ViewMax",
    preco: 1299.90,
    estoque: 8,
    ativo: true,
    especificacoes: {
      resolucao: "2560x1440",
      taxaAtualizacao: "165 Hz"
    }
  },
  {
    nome: "SSD NVMe 1 TB",
    categoria: "Armazenamento",
    marca: "FastDisk",
    preco: 499.90,
    estoque: 30,
    ativo: true,
    garantiaMeses: 36,
    tags: ["ssd", "nvme"]
  },
  {
    nome: "Placa de Vídeo",
    categoria: "Componentes",
    marca: "GPUnit",
    preco: 2799.90,
    estoque: 5,
    ativo: true,
    especificacoes: {
      memoriaVRAM: "12 GB",
      consumoWatts: 220
    }
  }
]);

// Coleção 2: pedidos
// Os itens são incorporados ao pedido e os atributos variam entre documentos,
// demonstrando documentos aninhados, arrays e schema-less.
db.pedidos.insertMany([
  {
    numeroPedido: "PED-1001",
    status: "Concluido",
    cliente: {
      nome: "Ana Souza",
      cidade: "Recife",
      telefone: "81911111111"
    },
    itens: [{ produto: "Notebook Gamer", quantidade: 1, precoUnitario: 5499.90 }],
    formaPagamento: "Cartao",
    valorTotal: 5499.90
  },
  {
    numeroPedido: "PED-1002",
    status: "Concluido",
    cliente: {
      nome: "Bruno Lima",
      cidade: "Joao Pessoa"
    },
    itens: [
      { produto: "Mouse Sem Fio", quantidade: 2, precoUnitario: 159.90 },
      { produto: "Teclado Mecânico", quantidade: 1, precoUnitario: 399.90 }
    ],
    formaPagamento: "Pix",
    valorTotal: 719.70
  },
  {
    numeroPedido: "PED-1003",
    status: "Cancelado",
    cliente: { nome: "Carla Reis", cidade: "Recife" },
    itens: [{ produto: "Monitor 27 Polegadas", quantidade: 1, precoUnitario: 1299.90 }],
    formaPagamento: "Boleto",
    valorTotal: 1299.90,
    motivoCancelamento: "Pagamento não confirmado"
  },
  {
    numeroPedido: "PED-1004",
    status: "Concluido",
    cliente: { nome: "Diego Alves", cidade: "Maceio" },
    itens: [{ produto: "SSD NVMe 1 TB", quantidade: 2, precoUnitario: 499.90 }],
    formaPagamento: "Cartao",
    valorTotal: 999.80
  },
  {
    numeroPedido: "PED-1005",
    status: "Concluido",
    cliente: {
      nome: "Elisa Moraes",
      cidade: "Recife",
      cupom: "TI10"
    },
    itens: [{ produto: "Placa de Vídeo", quantidade: 1, precoUnitario: 2799.90 }],
    formaPagamento: "Pix",
    valorTotal: 2799.90
  },
  {
    numeroPedido: "PED-1006",
    status: "Em processamento",
    cliente: { nome: "Fabio Silva", cidade: "Natal" },
    itens: [{ produto: "Monitor 27 Polegadas", quantidade: 1, precoUnitario: 1299.90 }],
    formaPagamento: "Cartao",
    valorTotal: 1299.90
  }
]);

// ================================================================
// Etapa 2 — Consultas de leitura com filtros avançados
// ================================================================

// Consulta 1: produtos com preço maior que R$ 500 (operador $gt)
print("Consulta 1 — Produtos acima de R$ 500:");
db.produtos.find({ preco: { $gt: 500 } }).forEach(printjson);

// Consulta 2: pedidos concluídos ou cancelados (operador $in)
print("Consulta 2 — Pedidos concluídos ou cancelados:");
db.pedidos.find({ status: { $in: ["Concluido", "Cancelado"] } }).forEach(printjson);

// Consulta 3: projeção com campos selecionados e _id oculto
print("Consulta 3 — Nome e cidade dos pedidos concluídos:");
db.pedidos.find(
  { status: "Concluido" },
  { _id: 0, numeroPedido: 1, "cliente.nome": 1, "cliente.cidade": 1 }
).forEach(printjson);

// ================================================================
// Etapa 3 — Manipulação e manutenção dos dados
// ================================================================

// updateOne com $set: altera o status de um pedido sem substituir o resto
print("updateOne — Pedido PED-1006 agora foi concluído:");
printjson(db.pedidos.updateOne(
  { numeroPedido: "PED-1006" },
  { $set: { status: "Concluido" } }
));

// updateMany com $set: aplica oferta a todos os produtos ativos
print("updateMany — Oferta aplicada aos produtos ativos:");
printjson(db.produtos.updateMany(
  { ativo: true },
  { $set: { emPromocao: true } }
));

// updateOne com $push: adiciona telefone sem apagar telefones anteriores
print("updateOne + $push — Novo telefone adicionado a Ana:");
printjson(db.pedidos.updateOne(
  { "cliente.nome": "Ana Souza" },
  { $push: { "cliente.telefones": "81922222222" } }
));

// deleteOne com filtro seguro: remove somente o pedido cancelado solicitado
print("deleteOne — Remove o pedido cancelado específico:");
printjson(db.pedidos.deleteOne({
  numeroPedido: "PED-1003",
  status: "Cancelado"
}));

// ================================================================
// Etapa 4 — Aggregation Pipelines
// ================================================================

// Pipeline 1: soma das vendas concluídas por cidade, da maior para a menor
print("Pipeline 1 — Total vendido por cidade:");
db.pedidos.aggregate([
  { $match: { status: "Concluido" } },
  {
    $group: {
      _id: "$cliente.cidade",
      totalVendido: { $sum: "$valorTotal" },
      quantidadePedidos: { $sum: 1 },
      ticketMedio: { $avg: "$valorTotal" }
    }
  },
  { $sort: { totalVendido: -1 } }
]).forEach(printjson);

// Pipeline 2: relatório formatado para apresentação ao usuário final
print("Pipeline 2 — Resumo amigável das vendas por cidade:");
db.pedidos.aggregate([
  { $match: { status: "Concluido" } },
  {
    $group: {
      _id: "$cliente.cidade",
      faturamento: { $sum: "$valorTotal" },
      pedidosConcluidos: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      cidade: "$_id",
      faturamento: { $round: ["$faturamento", 2] },
      pedidosConcluidos: 1
    }
  },
  { $sort: { faturamento: -1 } }
]).forEach(printjson);

// ================================================================
// Conferência final das duas coleções
// ================================================================
print("Conferência — Coleção produtos:");
db.produtos.find().forEach(printjson);
print("Conferência — Coleção pedidos:");
db.pedidos.find().forEach(printjson);
