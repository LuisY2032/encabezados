import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DatosGeneralesScreen from '../screens/DatosGeneralesScreen';
import EmpresaScreen from '../screens/EmpresaScreen';
import ActividadesScreen from '../screens/ActividadesScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    
      <Stack.Navigator initialRouteName="DatosGenerales">

        <Stack.Screen
          name="DatosGenerales"
          component={DatosGeneralesScreen}
        />

        <Stack.Screen
          name="Actividades"
          component={ActividadesScreen}
        />


        <Stack.Screen
          name="Empresa"
          component={EmpresaScreen}
        />

        

      </Stack.Navigator>

      

  );
}