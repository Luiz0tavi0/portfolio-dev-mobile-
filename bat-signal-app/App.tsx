import { StatusBar } from 'expo-status-bar';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import btm_background from './src/assets/batman_logo.png';
import styles from './AppStyles';
import MainForm from './src/components/forms/MainForm';
import HomeScreen from './screens/Home';

export default function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <ImageBackground source={btm_background} style={styles.container}>
      <StatusBar style="auto" />
      {showForm ? (
        <MainForm onClose={() => setShowForm(false)} />
      ) : (
        <HomeScreen onOpenForm={() => setShowForm(true)} />
      )}
    </ImageBackground>
  )
}
