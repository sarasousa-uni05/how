function normalizarValor(valor) { return valor.trim().replace(',', '.'); }

function resumir(lista) {
  let receitas = 0, despesas = 0;
  for (const item of lista) {
    if (item.tipo === 'Receita') receitas += item.centavos;
    else despesas += item.centavos;
  }
  return { receitas, despesas, saldo: receitas - despesas };
}
function validar(dados) {
  if (!dados.descricao.trim()) return 'Informe a descrição.';
  const valor = normalizarValor(dados.valor);
  if (!/^\d+(\.\d{1,2})?$/.test(valor) || Number(valor) <= 0 || Number(valor) > 999999999) return 'Informe um valor positivo com até duas casas decimais.';
  if (!['Receita','Despesa'].includes(dados.tipo)) return 'Informe o tipo.';
  if (!['Alimentação','Transporte','Moradia','Outros'].includes(dados.categoria)) return 'Informe a categoria.';
  const data = new Date(dados.data + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dados.data) || isNaN(data.getTime()) || data.toISOString().slice(0,10) !== dados.data) return 'Informe uma data válida (AAAA-MM-DD).';
  return '';
}
function adicionar(lista, dados, id) {
  const erro = validar(dados);
  if (erro) throw new Error(erro);
  return [...lista, { id, descricao: dados.descricao.trim(), tipo: dados.tipo, categoria: dados.categoria, data: dados.data, centavos: Math.round(Number(normalizarValor(dados.valor)) * 100) }];
}
function excluir(lista, id) { return lista.filter(item => item.id !== id); }
module.exports = { resumir, validar, adicionar, excluir };
