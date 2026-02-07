// App.tsx  (at project root: E:\MerlaApp\App.tsx)
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import FlockMasterStageScreen from './src/screens/FlockMasterStageScreen';

export type RootStackParamList = {
  FlockMasterStage: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="FlockMasterStage"
        screenOptions={{ headerShown: true }}
      >
        <Stack.Screen
          name="FlockMasterStage"
          component={FlockMasterStageScreen}
          options={{ title: 'Flock Master Stage' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
