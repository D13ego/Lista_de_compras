import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import { db } from './firebaseConfig';
import { collection, addDoc, onSnapshot, query, serverTimestamp, deleteDoc, doc, updateDoc } from 'firebase/firestore';

export default function ListaProdutos() {
  const [nome, setNome] = useState('');
  const [qtd, setQtd] = useState('');
  const [preco, setPreco] = useState('');
  const [produtos, setProdutos] = useState([]);

  // BUSCAR PRODUTOS EM TEMPO REAL
  useEffect(() => {
    const q = query(collection(db, "produtos"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const itens = [];
      querySnapshot.forEach((doc) => {
        itens.push({ ...doc.data(), id: doc.id });
      });
      setProdutos(itens);
    });
    return () => unsubscribe();
  }, []);

  // ADICIONAR PRODUTO
  const adicionarProduto = async () => {
    if (nome === '' || qtd === '' || preco === '') {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }
    try {
      await addDoc(collection(db, "produtos"), {
        nomeProduto: nome,
        quantidade: Number(qtd),
        precoUnitario: Number(preco),
        dataAdicao: serverTimestamp(),
        comprado: false // Campo para o desafio extra
      });
      setNome(''); setQtd(''); setPreco('');
    } catch (e) {
      console.error("Erro ao adicionar: ", e);
    }
  };

  // EXCLUIR PRODUTO
  const excluirProduto = async (id) => {
    await deleteDoc(doc(db, "produtos", id));
  };

  // MARCAR COMO COMPRADO (DESAFIO EXTRA)
  const alternarComprado = async (id, statusAtual) => {
    const docRef = doc(db, "produtos", id);
    await updateDoc(docRef, { comprado: !statusAtual });
  };

  // CÁLCULOS TOTAIS
  const totalGeral = produtos.reduce((sum, item) => sum + (item.quantidade * item.precoUnitario), 0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Super Fácil 🛒</Text>

      {/* FORMULÁRIO DE CADASTRO */}
      <View style={styles.form}>
        <TextInput style={styles.input} placeholder="Produto" value={nome} onChangeText={setNome} />
        <View style={styles.row}>
          <TextInput style={[styles.input, { flex: 1 }]} placeholder="Qtd" value={qtd} onChangeText={setQtd} keyboardType="numeric" />
          <TextInput style={[styles.input, { flex: 2, marginLeft: 10 }]} placeholder="Preço Unit. R$" value={preco} onChangeText={setPreco} keyboardType="numeric" />
        </View>
        <TouchableOpacity style={styles.botaoAdd} onPress={adicionarProduto}>
          <Text style={styles.botaoTexto}>Adicionar à Lista</Text>
        </TouchableOpacity>
      </View>

      {/* EXIBIÇÃO DO TOTAL GERAL EM TEMPO REAL */}
      <View style={styles.cardTotal}>
        <Text style={styles.totalTexto}>Total da Lista: R$ {totalGeral.toFixed(2)}</Text>
        <Text style={styles.resumo}>Itens: {produtos.length}</Text>
      </View>

      {/* LISTA DE PRODUTOS */}
      <FlatList
        data={produtos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.item, item.comprado && styles.itemComprado]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.nomeItem, item.comprado && styles.textoRiscado]}>{item.nomeProduto}</Text>
              <Text style={styles.detalhesItem}>{item.quantidade}x R$ {item.precoUnitario.toFixed(2)}</Text>
              <Text style={styles.subtotal}>Subtotal: R$ {(item.quantidade * item.precoUnitario).toFixed(2)}</Text>
            </View>
            
            <View style={styles.acoes}>
              <TouchableOpacity onPress={() => alternarComprado(item.id, item.comprado)}>
                <Text style={styles.botaoIcone}>{item.comprado ? "✅" : "🔘"}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => excluirProduto(item.id)}>
                <Text style={styles.botaoIcone}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f2f5', paddingTop: 60 },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#2c3e50', textAlign: 'center', marginBottom: 20 },
  form: { backgroundColor: '#fff', padding: 15, borderRadius: 10, elevation: 3, marginBottom: 20 },
  input: { borderBottomWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 10 },
  row: { flexDirection: 'row' },
  botaoAdd: { backgroundColor: '#2ecc71', padding: 12, borderRadius: 5, alignItems: 'center' },
  botaoTexto: { color: '#fff', fontWeight: 'bold' },
  cardTotal: { backgroundColor: '#34495e', padding: 15, borderRadius: 10, marginBottom: 20 },
  totalTexto: { color: '#fff', fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  resumo: { color: '#bdc3c7', textAlign: 'center', fontSize: 14 },
  item: { backgroundColor: '#fff', padding: 15, borderRadius: 8, flexDirection: 'row', marginBottom: 10, alignItems: 'center' },
  itemComprado: { backgroundColor: '#d1ffd6', opacity: 0.7 },
  nomeItem: { fontSize: 18, fontWeight: 'bold' },
  textoRiscado: { textDecorationLine: 'line-through', color: '#7f8c8d' },
  detalhesItem: { color: '#7f8c8d' },
  subtotal: { color: '#27ae60', fontWeight: 'bold' },
  acoes: { flexDirection: 'row', marginLeft: 10 },
  botaoIcone: { fontSize: 24, marginLeft: 15 }
});
