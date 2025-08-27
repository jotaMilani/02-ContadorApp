import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ImageBackground } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  const handleCrement = () => setContador(contador + 1);
  const handleDecrement = () => contador > 0 && setContador(contador - 1);
  const handleReset = () => setContador(0);

  return (
    <ImageBackground
      source={require('./assets/giphy.webp')} // Coloque sua imagem na pasta assets
      style={styles.container}
      resizeMode="cover" // Faz a imagem cobrir toda a tela
    >
      <Text style={styles.title}>Contador</Text>
      <Text style={styles.counterText}>{contador}</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleCrement}>
          <Text style={styles.buttonText}>Aumentar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleDecrement}>
          <Text style={styles.buttonText}>Diminuir</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={[styles.button, styles.reset]} onPress={handleReset}>
        <Text style={styles.buttonText}>Zerar</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#fff', // branco pra destacar sobre a imagem
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  counterText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#fff', // branco
    marginBottom: 30,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  buttonContainer: {
    flexDirection: 'row-reverse',
    marginBottom: 20,
    gap: 6,
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  reset: {
    backgroundColor: '#FF4136',
  },
});
