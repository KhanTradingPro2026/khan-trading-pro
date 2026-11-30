
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.logo}>KHAN TRADING PRO</Text>
      <Text style={styles.subtitle}>
        SMART TRADING PLATFORM
      </Text>

      <View style={styles.card}>
        <Text style={styles.heading}>MARKET WATCH</Text>
        <Text style={styles.market}>XAUUSD  |  GOLD</Text>
        <Text style={styles.price}>LIVE PRICE</Text>
        <Text style={styles.wait}>Waiting for market data...</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>TRADING SIGNALS</Text>
        <Text style={styles.wait}>No active signal</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>MY DASHBOARD</Text>
        <Text style={styles.wait}>Account Balance: Demo</Text>
        <Text style={styles.wait}>Risk Management: Ready</Text>
      </View>

      <Text style={styles.footer}>
        Powered by KHAN TRADING PRO
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07111F',
    padding: 20,
    paddingTop: 55
  },
  logo: {
    color: '#F5C542',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  subtitle: {
    color: '#AAB7C4',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30
  },
  card: {
    backgroundColor: '#132238',
    borderRadius: 14,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#263B54'
  },
  heading: {
    color: '#F5C542',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 15
  },
  market: {
    color: 'white',
    fontSize: 21,
    fontWeight: 'bold'
  },
  price: {
    color: '#F5C542',
    fontSize: 17,
    marginTop: 12
  },
  wait: {
    color: '#B7C5D4',
    fontSize: 14,
    marginTop: 8
  },
  footer: {
    color: '#8293A6',
    textAlign: 'center',
    marginTop: 15
  }
});
