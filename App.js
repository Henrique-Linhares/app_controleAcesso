import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';

export default function App() {
  const [senha, setSenha] = useState('');

  const limpar = () => {
    setSenha('');
  }

  const digitar = (numero) => {
    setSenha(senha + numero);
  }

  const enviarDados = () => {
    alert("Sucesso!");
  }

  const BotaoNumero = ({ numero }) => (
    <TouchableOpacity style={styles.botaoTeclado} onPress={() => digitar(numero)}>
      <Text style={styles.textoDigito}>{numero}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.textoLogo}>SENAI</Text>
      </View>

      <Text style={styles.titulo}>Terminal de Controle de Acesso</Text>

      <TextInput
        style={styles.entrada}
        value={senha}
        secureTextEntry={true}
        editable={false}
      />

      <View style={styles.teclado}>
        <View style={styles.linha}>
          <BotaoNumero numero="1" />
          <BotaoNumero numero="2" />
          <BotaoNumero numero="3" />
        </View>
        <View style={styles.linha}>
          <BotaoNumero numero="4" />
          <BotaoNumero numero="5" />
          <BotaoNumero numero="6" />
        </View>
        <View style={styles.linha}>
          <BotaoNumero numero="7" />
          <BotaoNumero numero="8" />
          <BotaoNumero numero="9" />
        </View>
        <View style={styles.linha}>
          <BotaoNumero numero="0" />
        </View>
      </View>

      <View style={styles.linhaAcao}>
        <TouchableOpacity style={[styles.botaoAcao, styles.botaoLimpar]} onPress={limpar}>
          <Text style={styles.textoAcao}>Limpar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.botaoAcao, styles.botaoAcessar]} onPress={enviarDados}>
          <Text style={styles.textoAcao}>Acessar</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    paddingTop: 50,
  },
  cabecalho: {
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#005599',
    paddingHorizontal: 20,
  },
  textoLogo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#005599',
    fontStyle: 'italic',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    width: '80%',
    marginBottom: 20,
  },
  entrada: {
    width: '85%',
    height: 50,
    backgroundColor: '#FFF',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#CCC',
    fontSize: 24,
    paddingHorizontal: 15,
    marginBottom: 30,
    textAlign: 'center',
  },
  teclado: {
    width: '100%',
    alignItems: 'center',
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 15,
  },
  botaoTeclado: {
    width: 70,
    height: 70,
    backgroundColor: '#333',
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  textoDigito: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  linhaAcao: {
    flexDirection: 'row',
    marginTop: 20,
    width: '85%',
    justifyContent: 'space-between',
  },
  botaoAcao: {
    flex: 0.48,
    height: 55,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoLimpar: { backgroundColor: '#D9453D' },
  botaoAcessar: { backgroundColor: '#1F9D33' },
  textoAcao: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});