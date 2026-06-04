import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import api from '../services/api';

export default function CadastroLivroScreen({ navigation }) {

  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [anoPublicacao, setAnoPublicacao] = useState('');

  const adicionarLivro = async () => {

    try {

      if (!titulo || !autor || !anoPublicacao) {
        alert('Preencha todos os campos!');
        return;
      }

      await api.post('/', {
        titulo,
        autor,
        anoPublicacao: Number(anoPublicacao),
        status: 'disponivel'
      });

      alert('Livro cadastrado com sucesso!');

      navigation.goBack();

    } catch (error) {
      console.log(error);
      alert('Erro ao cadastrar livro.');
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Cadastro de Livro
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={styles.input}
        placeholder="Autor"
        value={autor}
        onChangeText={setAutor}
      />

      <TextInput
        style={styles.input}
        placeholder="Ano de publicação"
        value={anoPublicacao}
        onChangeText={setAnoPublicacao}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={adicionarLivro}
      >
        <Text>
          Salvar
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },

  titulo: {
    fontSize: 24,
    marginBottom: 20
  },

  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 10
  },

  botao: {
    backgroundColor: '#ccc',
    padding: 10
  }
});