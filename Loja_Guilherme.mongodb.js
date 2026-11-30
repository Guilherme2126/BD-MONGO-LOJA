// Seleciona/cria o banco de dados do projeto
use('ProjetoAV2_TechStoreDB');

// Limpa coleções anteriores caso precise rodar o script várias vezes nos testes
db.Produtos.drop();
db.Pedidos.drop();

// 1. Inserindo 1 produto com insertOne() - Notebook
db.Produtos.insertOne({
  nome: "Notebook Gamer Nitro V",
  categoria: "Notebooks",
  preco: 4800.00,
  estoque: 15,
  // Objeto aninhado (Embedded Document) com specs de notebook
  especificacoes: {
    processador: "Intel Core i5-13420H",
    ram_gb: 16,
    ssd_gb: 512,
    placa_video: "RTX 3050"
  },
  // Arrays para tags e avaliações
  tags: ["gamer", "notebook", "rtx"],
  avaliacoes: [
    { usuario: "Lucas M.", nota: 5, comentario: "Roda tudo no alto!" }
  ]
});

// 2. Inserindo múltiplos produtos com insertMany() (demonstrando schema-less)
db.Produtos.insertMany([
  {
    nome: "Monitor UltraGear 24",
    categoria: "Monitores",
    preco: 950.00,
    estoque: 30,
    // Atributos diferentes do notebook na mesma coleção (schema-less)
    especificacoes: {
      polegadas: 24,
      taxa_atualizacao_hz: 144,
      painel: "IPS"
    },
    tags: ["monitor", "144hz", "ips"],
    avaliacoes: [
      { usuario: "Ana P.", nota: 5, comentario: "Cores excelentes." },
      { usuario: "Carlos R.", nota: 4, comentario: "Bom custo-benefício." }
    ]
  },
  {
    nome: "Teclado Mecânico RGB",
    categoria: "Perifericos",
    preco: 320.00,
    estoque: 50,
    especificacoes: {
      switch: "Outemu Red",
      layout: "ABNT2",
      conexao: "USB-C"
    },
    tags: ["teclado", "mecanico", "rgb"],
    avaliacoes: []
  },
  {
    nome: "SSD NVMe 1TB Kingston",
    categoria: "Hardware",
    preco: 450.00,
    estoque: 8,
    especificacoes: {
      capacidade_gb: 1000,
      leitura_mbps: 3500
    },
    tags: ["armazenamento", "ssd", "upgrade"],
    avaliacoes: []
  },
  {
    nome: "Placa de Vídeo RTX 4060",
    categoria: "Hardware",
    preco: 2150.00,
    estoque: 5,
    especificacoes: {
      vram_gb: 8,
      memoria_tipo: "GDDR6"
    },
    tags: ["gpu", "nvidia", "gamer"],
    avaliacoes: []
  }
]);

// 3. Inserindo 3 pedidos na coleção Pedidos (totalizando 8 documentos no banco)
db.Pedidos.insertMany([
  {
    cliente: { nome: "Mariana Silva", cidade: "São Paulo" },
    itens: [
      { produto: "Notebook Gamer Nitro V", quantidade: 1, subtotal: 4800.00 }
    ],
    valor_total: 4800.00,
    forma_pagamento: "Cartão de Crédito",
    status: "Concluido"
  },
  {
    cliente: { nome: "Pedro Henrique", cidade: "Campinas" },
    itens: [
      { produto: "Monitor UltraGear 24", quantidade: 1, subtotal: 950.00 },
      { produto: "Teclado Mecânico RGB", quantidade: 1, subtotal: 320.00 }
    ],
    valor_total: 1270.00,
    forma_pagamento: "PIX",
    status: "Concluido"
  },
  {
    cliente: { nome: "João Pedro", cidade: "São Paulo" },
    itens: [
      { produto: "SSD NVMe 1TB Kingston", quantidade: 2, subtotal: 900.00 }
    ],
    valor_total: 900.00,
    forma_pagamento: "Boleto",
    status: "Cancelado"
  }
]);

// ==========================================
// ETAPA 2: CONSULTAS DE LEITURA E FILTROS
// ==========================================

// 1. Comparação numérica ($gt): Produtos com preço maior que R$ 1.000,00
db.Produtos.find({ preco: { $gt: 1000 } });

// 2. Operador de lista ($in): Produtos das categorias Hardware ou Perifericos
db.Produtos.find({ categoria: { $in: ["Hardware", "Perifericos"] } });

// 3. Projeção ocultando o _id: Exibe apenas nome, categoria e preço
db.Produtos.find(
  {}, 
  { _id: 0, nome: 1, categoria: 1, preco: 1 }
);

// ==========================================
// ETAPA 3: MANIPULAÇÃO E MANUTENÇÃO DE DADOS
// ==========================================

// 1. updateOne com $set: Atualiza o preço de um produto específico
db.Produtos.updateOne(
  { nome: "SSD NVMe 1TB Kingston" },
  { $set: { preco: 419.90 } }
);

// 2. updateMany com $set: Marca todos os produtos de Hardware como "em_promocao: true"
db.Produtos.updateMany(
  { categoria: "Hardware" },
  { $set: { em_promocao: true } }
);

// 3. updateOne com $push: Adiciona uma nova avaliação ao array do Teclado
db.Produtos.updateOne(
  { nome: "Teclado Mecânico RGB" },
  { 
    $push: { 
      avaliacoes: { usuario: "Beatriz L.", nota: 5, comentario: "Muito macio para digitar!" } 
    } 
  }
);

// 4. deleteMany com filtro seguro: Remove pedidos cancelados (nunca usar filtro vazio {})
db.Pedidos.deleteMany({ status: "Cancelado" });

// ==========================================
// ETAPA 4: AGGREGATION PIPELINE
// ==========================================

// Pipeline 1: Faturamento total por forma de pagamento (apenas pedidos concluídos), do maior para o menor
db.Pedidos.aggregate([
  { $match: { status: "Concluido" } },
  { 
    $group: { 
      _id: "$forma_pagamento", 
      total_faturado: { $sum: "$valor_total" },
      qtd_pedidos: { $sum: 1 }
    } 
  },
  { $sort: { total_faturado: -1 } }
]);

// Pipeline 2: Relatório formatado de preço médio e estoque total por categoria (ocultando _id)
db.Produtos.aggregate([
  { $match: { estoque: { $gt: 0 } } },
  { 
    $group: { 
      _id: "$categoria", 
      preco_medio: { $avg: "$preco" },
      estoque_total: { $sum: "$estoque" }
    } 
  },
  { 
    $project: { 
      _id: 0,
      Categoria: "$_id",
      Preco_Medio_Reais: { $round: ["$preco_medio", 2] },
      Unidades_Em_Estoque: "$estoque_total"
    } 
  }
]);