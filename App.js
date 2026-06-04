import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListaLivrosScreen from './src/screens/ListaLivrosScreen';
import CadastroLivroScreen from './src/screens/CadastroLivroScreen';
import EditarLivroScreen from './src/screens/EditarLivroScreen';

const Stack = createNativeStackNavigator();

export default function App() {

  return (
    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen
          name="ListaLivros"
          component={ListaLivrosScreen}
        />

        <Stack.Screen
          name="CadastroLivro"
          component={CadastroLivroScreen}
        />

        <Stack.Screen
          name="EditarLivro"
          component={EditarLivroScreen}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}