import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        TaskFlow
      </Text>

      <Text style={styles.subtitle}>
        Checkpoint 1: Estructura Base
      </Text>

      <Text style={styles.status}>
        Estructura base lista
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#172554',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 18,
    color: '#BFDBFE',
    textAlign: 'center',
    marginBottom: 20,
  },

  status: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4ADE80',
  },
});