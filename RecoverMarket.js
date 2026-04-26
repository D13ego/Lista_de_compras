import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { auth } from './firebaseConfig';
import { sendPasswordResetEmail } from 'firebase/auth';

export default function RecoverMarket({ navigation }) {
  const [email, setEmail] = useState('');

  const recuperarSenha = () => {
    if (email === '') {
      Alert.alert('Erro', 'Por favor, digite seu e-mail.');
      return;
    }

    sendPasswordResetEmail(auth, email)
      .then(() => {
        Alert.alert('Sucesso', 'E-mail de recuperação enviado! Verifique sua caixa de entrada.');
        navigation.goBack(); // Volta para a tela de login
      })
      .catch((error) => {
        Alert.alert('Erro', 'Não foi possível enviar o e-mail. Verifique se o endereço está correto.');
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Recuperar Senha</Text>
      <Text style={styles.subtitulo}>Enviaremos um link para o seu e-mail cadastrado.</Text>

      <TextInput
        style={styles.input}
        placeholder="Seu E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TouchableOpacity style={styles.botao} onPress={recuperarSenha}>
        <Text style={styles.botaoTexto}>Enviar E-mail</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Voltar para o Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  titulo: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 10, color: '#2ecc71' },
  subtitulo: { textAlign: 'center', marginBottom: 30, color: '#666' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 20, borderWidth: 1, borderColor: '#ddd' },
  botao: { backgroundColor: '#2ecc71', padding: 15, borderRadius: 8, alignItems: 'center' },
  botaoTexto: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  link: { marginTop: 20, textAlign: 'center', color: '#3498db' }
});
