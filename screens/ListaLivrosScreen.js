import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import api from '../services/api';

export default function ListaLivrosScreen({ navigation }) {

  const [livros, setLivros] = useState([]);

  const carregarLivros = async () => {
    try {

      const response = await api.get('/');

      setLivros(response.data);

    } catch (error) {
      console.log(error);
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

  useEffect(() => {
    carregarLivros();
  }, []);

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Biblioteca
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
        keyExtractor={(item) => item._id}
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
    marginBottom: 20
  },

  botao: {
    backgroundColor: '#ccc',
    padding: 10,
    marginBottom: 20
  },

  textoBotao: {
    textAlign: 'center'
  },

  card: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10
  },

  nome: {
    fontWeight: 'bold'
  },

  editar: {
    marginTop: 10
  },

  excluir: {
    marginTop: 10
  }
});