import 'react-native-gesture-handler';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Routes } from './src/routes/routes';
import theme from './src/styles/ThemeStyle';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
          <Routes />
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}