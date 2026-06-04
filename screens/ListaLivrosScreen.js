import React, { useState, useCallback } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import api from '../services/api';

export default function ListaLivrosScreen({ navigation }) {

  const [livros, setLivros] = useState([]);

  const carregarLivros = async () => {
    try {

      const response = await api.get('/');

      console.log('Dados recebidos:', response.data);
      console.log('Quantidade:', response.data.length);

      setLivros(response.data);

    } catch (error) {
      console.log('Erro ao carregar livros:', error);
    }
  };

  const deletarLivro = async (id) => {
    try {

      await api.delete(`/${id}`);

      carregarLivros();

    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      carregarLivros();
    }, [])
  );

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Biblioteca
      </Text>

      <Text style={styles.contador}>
        Livros encontrados: {livros.length}
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('CadastroLivro')}
      >
        <Text style={styles.textoBotao}>
          Novo Livro
        </Text>
      </TouchableOpacity>

      <FlatList
        data={livros}
        keyExtractor={(item) => item._id.toString()}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhum livro encontrado
          </Text>
        }
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Text style={styles.nome}>
              {item.titulo}
            </Text>

            <Text>
              Autor: {item.autor}
            </Text>

            <Text>
              Ano: {item.anoPublicacao}
            </Text>

            <Text>
              Status: {item.status}
            </Text>

            <TouchableOpacity
              style={styles.editar}
              onPress={() =>
                navigation.navigate('EditarLivro', {
                  livro: item
                })
              }
            >
              <Text>Editar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.excluir}
              onPress={() => deletarLivro(item._id)}
            >
              <Text>Excluir</Text>
            </TouchableOpacity>

          </View>

        )}
      />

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
    marginBottom: 10
  },

  contador: {
    marginBottom: 15
  },

  botao: {
    backgroundColor: '#ccc',
    padding: 10,
    marginBottom: 20
  },

  textoBotao: {
    textAlign: 'center'
  },

  vazio: {
    textAlign: 'center',
    marginTop: 20
  },

  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8
  },

  nome: {
    fontWeight: 'bold',
    fontSize: 16
  },

  editar: {
    marginTop: 10
  },

  excluir: {
    marginTop: 10
  }
});