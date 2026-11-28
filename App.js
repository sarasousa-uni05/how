import React, { useEffect, useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
const { resumir, adicionar, excluir } = require('./src/financeiro');
const chave = 'meu-saldo-lancamentos';
const categorias = ['Alimentação', 'Transporte', 'Moradia', 'Outros'];
const moeda = n => 'R$ ' + (n / 100).toFixed(2).replace('.', ',');
const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };

const nomeTipo = tipo => tipo === 'Receita' ? 'Entrada' : tipo === 'Despesa' ? 'Saída' : tipo;

function Controle() {
  const [lista, setLista] = useState([]);
  const [pronto, setPronto] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tipo, setTipo] = useState('Receita');
  const [categoria, setCategoria] = useState('Outros');
  const [data, setData] = useState(hoje);
  useEffect(() => {
    AsyncStorage.getItem(chave).then(texto => {
      if (texto) setLista(JSON.parse(texto));
      setPronto(true);
    }).catch(() => Alert.alert('Erro', 'Não foi possível carregar os dados. Reabra o aplicativo.'));
  }, []);
  const resumo = resumir(lista);
  async function salvar(novaLista) {
    setOcupado(true);
    try { await AsyncStorage.setItem(chave, JSON.stringify(novaLista)); setLista(novaLista); return true; }
    catch { Alert.alert('Erro', 'Não foi possível salvar.'); return false; }
    finally { setOcupado(false); }
  }
  async function cadastrar() {
    try {
      const nova = adicionar(lista, { descricao, valor, tipo, categoria, data }, Date.now().toString());
      if (await salvar(nova)) { setDescricao(''); setValor(''); }
    } catch (e) { Alert.alert('Atenção', e.message); }
  }
  function remover(id) {
    Alert.alert('Excluir lançamento?', 'O saldo será atualizado.', [
      { text: 'Cancelar', style: 'cancel' }, { text: 'Excluir', style: 'destructive', onPress: () => salvar(excluir(lista,id)) }
    ]);
  }
  function opcoes(itens, atual, alterar) {
    return <View style={s.opcoes}>{itens.map(item => <TouchableOpacity key={item} onPress={() => alterar(item)} style={[s.opcao, atual === item && s.selecionado]}><Text style={atual === item ? s.branco : s.texto}>{nomeTipo(item)}</Text></TouchableOpacity>)}</View>;
  }
  if (!pronto) return <ActivityIndicator style={{flex:1}} />;
  return <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.pagina}>
    <Text style={s.titulo}>Meu Saldo</Text>
    <Text style={s.subtitulo}>Controle financeiro</Text>
    <View style={s.bloco}>
      <Text style={s.h2}>Resumo</Text>
      <Text style={s.texto}>Total de entradas: {moeda(resumo.receitas)}</Text>
      <Text style={s.texto}>Total de saídas: {moeda(resumo.despesas)}</Text>
      <Text style={[s.saldo, resumo.saldo < 0 && {color:'#a33'}]}>Saldo: {moeda(resumo.saldo)}</Text>
    </View>
    <View style={s.bloco}>
      <Text style={s.h2}>Novo lançamento</Text>
      <Text>Descrição</Text><TextInput style={s.input} value={descricao} onChangeText={setDescricao} placeholder="Ex.: Mercado" />
      <Text>Valor (R$)</Text><TextInput style={s.input} value={valor} onChangeText={setValor} keyboardType="decimal-pad" placeholder="0,00" />
      <Text>Tipo de lançamento</Text>{opcoes(['Receita','Despesa'],tipo,setTipo)}
      <Text>Categoria</Text>{opcoes(categorias,categoria,setCategoria)}
      <Text>Data (AAAA-MM-DD)</Text><TextInput style={s.input} value={data} onChangeText={setData} placeholder="2026-11-24" />
      <Button title="Adicionar" color="#34664d" onPress={cadastrar} disabled={ocupado} />
    </View>
    <View style={s.bloco}><Text style={s.h2}>Histórico</Text>
      {!lista.length && <Text>Nenhum lançamento cadastrado.</Text>}
      {[...lista].reverse().map(item => <View style={s.item} key={item.id}>
        <Text style={{fontWeight:'bold'}}>{item.descricao} — {moeda(item.centavos)}</Text>
        <Text>{nomeTipo(item.tipo)} | {item.categoria}</Text><Text>{item.data.split('-').reverse().join('/')}</Text>
        <TouchableOpacity disabled={ocupado} onPress={() => remover(item.id)}><Text style={s.excluir}>Excluir</Text></TouchableOpacity>
      </View>)}
    </View>
  </ScrollView>;
}
export default function App() { return <SafeAreaProvider><SafeAreaView style={{flex:1,backgroundColor:'#f4f5f3'}}><Controle /></SafeAreaView></SafeAreaProvider>; }
const s = StyleSheet.create({ pagina:{padding:18}, titulo:{fontSize:27,fontWeight:'bold',color:'#34664d'}, subtitulo:{fontSize:15,marginBottom:18}, bloco:{borderWidth:1,borderColor:'#ccc',backgroundColor:'white',padding:14,marginBottom:15,borderRadius:5}, h2:{fontSize:19,fontWeight:'bold',marginBottom:10}, texto:{fontSize:15,color:'#222',marginBottom:3}, saldo:{fontSize:19,fontWeight:'bold',color:'#34664d',marginTop:8}, input:{borderWidth:1,borderColor:'#bbb',borderRadius:4,padding:9,marginTop:4,marginBottom:12,color:'#222'}, opcoes:{flexDirection:'row',flexWrap:'wrap',marginBottom:10,marginTop:4}, opcao:{padding:7,borderWidth:1,borderColor:'#aaa',borderRadius:4,marginRight:5,marginBottom:4}, selecionado:{backgroundColor:'#34664d',borderColor:'#34664d'}, branco:{color:'white'}, item:{borderTopWidth:1,borderColor:'#ddd',paddingVertical:10}, excluir:{color:'#a33',paddingVertical:7} });
