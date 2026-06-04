import React, { useState } from 'react';
import { Picker } from '@react-native-picker/picker';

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

  console.log('Livro recebido:', livro);
  console.log('ID:', livro._id);

  const [titulo, setTitulo] = useState(livro.titulo);
  const [autor, setAutor] = useState(livro.autor);
  const [anoPublicacao, setAnoPublicacao] = useState(
    livro.anoPublicacao.toString()
  );
  const [status, setStatus] = useState(livro.status);

  const atualizarLivro = async () => {

    try {

      console.log('Atualizando livro:', livro._id);

      await api.put(`/${livro._id}`, {
        titulo,
        autor,
        anoPublicacao: Number(anoPublicacao),
        status
      });

      alert('Livro atualizado com sucesso!');

      navigation.goBack();

    } catch (error) {

      console.log('STATUS:', error.response?.status);
      console.log('DATA:', error.response?.data);
      console.log('ERRO:', error.message);

      alert('Erro ao atualizar livro');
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
        placeholder="Título"
      />

      <TextInput
        style={styles.input}
        value={autor}
        onChangeText={setAutor}
        placeholder="Autor"
      />

      <TextInput
        style={styles.input}
        value={anoPublicacao}
        onChangeText={setAnoPublicacao}
        keyboardType="numeric"
        placeholder="Ano de publicação"
      />

      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={status}
          onValueChange={(itemValue) => setStatus(itemValue)}
        >
          <Picker.Item
            label="Disponível"
            value="disponivel"
          />
          <Picker.Item
            label="Emprestado"
            value="emprestado"
          />
        </Picker>
      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={atualizarLivro}
      >
        <Text style={styles.textoBotao}>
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
    fontWeight: 'bold',
    marginBottom: 20
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 10,
    padding: 10
  },

  botao: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8
  },

  textoBotao: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  
  pickerContainer: {
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 8,
  marginBottom: 10
},
});