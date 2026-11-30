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