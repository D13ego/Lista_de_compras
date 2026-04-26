import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { auth } from './firebaseConfig'; 
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const realizarLogin = () => {
    if (email === '' || senha === '') {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

     const emailLimpo = email.trim().toLowerCase();

    signInWithEmailAndPassword(auth, emailLimpo, senha)
      .then(() => {
        Alert.alert('Sucesso', 'Bem-vindo ao Super Fácil!');
       
        navigation.navigate('ListaProdutos'); 
      })
      .catch((error) => {
        Alert.alert('Erro técnico', error.code);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Super Fácil</Text>
      
  <TextInput
    style={styles.input}
    placeholder="Seu E-mail"
    value={email}
    onChangeText={setEmail}
    keyboardType="email-address"
  />

  <TextInput
    style={styles.input}
    placeholder="Sua Senha"
    value={senha}
    onChangeText={setSenha}
    secureTextEntry
  />

  

    <TouchableOpacity style={styles.botao} onPress={realizarLogin}>
      <Text style={styles.botaoTexto}>Entrar</Text>
    </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Recover')}>
  <Text style={styles.link}>Esqueci minha senha</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => navigation.navigate('Register')}>
  <Text style={styles.link}>Não tem conta? Cadastre-se aqui</Text>
</TouchableOpacity>


    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  titulo: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 40, color: '#2ecc71' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
  botao: { backgroundColor: '#2ecc71', padding: 15, borderRadius: 8, alignItems: 'center' },
  botaoTexto: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  link: { marginTop: 20, textAlign: 'center', color: '#3498db' }
});
