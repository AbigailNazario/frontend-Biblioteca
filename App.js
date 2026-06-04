import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListaLivrosScreen from './screens/ListaLivrosScreen';
import CadastroLivroScreen from './screens/CadastroLivroScreen';
import EditarLivrosScreens from './screens/EditarLivrosScreens';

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
          component={EditarLivrosScreens}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}