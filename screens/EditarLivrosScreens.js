import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import api from '../services/api';

export default function EditarLivroScreen({
  route,
  navigation
}) {

  const { livro } = route.params;

  const [titulo, setTitulo] = useState(livro.titulo);
  const [autor, setAutor] = useState(livro.autor);
  const [anoPublicacao, setAnoPublicacao] = useState(
    livro.anoPublicacao.toString()
  );
  const [status, setStatus] = useState(livro.status);

  const atualizarLivro = async () => {

    try {

      await api.put(`/${livro._id}`, {
        titulo,
        autor,
        anoPublicacao: Number(anoPublicacao),
        status
      });

      alert('Livro atualizado!');

      navigation.goBack();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Editar Livro
      </Text>

      <TextInput
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={styles.input}
        value={autor}
        onChangeText={setAutor}
      />

      <TextInput
        style={styles.input}
        value={anoPublicacao}
        onChangeText={setAnoPublicacao}
      />

      <TextInput
        style={styles.input}
        value={status}
        onChangeText={setStatus}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={atualizarLivro}
      >
        <Text>
          Atualizar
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