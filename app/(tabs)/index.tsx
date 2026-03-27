import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';

export default function HomeScreen() {
  const [healthStatus, setHealthStatus] = useState<'ok' | 'erro' | 'checando'>('checando')
  const [lastCheck, setLastCheck] = useState<string | null>(null)

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch(`http://192.168.0.63:8000/lumen/health`)
        if (response.ok) {
          setHealthStatus('ok')
          console.log('[Health] Backend OK -', new Date().toLocaleTimeString())
        } else {
          setHealthStatus('erro');
          console.warn('[Health] Backend retornou status:', response.status)
        }
      } catch (error) {
        setHealthStatus('erro')
        console.error('[Health] Falha ao conectar:', error)
      } finally {
        setLastCheck(new Date().toLocaleTimeString())
      }
    }

    checkHealth()
    const interval = setInterval(checkHealth, 2 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Falaí pai</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Status do backend</ThemedText>
        <ThemedText>
          {healthStatus === 'ok' && '🟢 Backend online'}
          {healthStatus === 'erro' && '🔴 Backend offline ou inacessível'}
          {healthStatus === 'checando' && '🟡 Verificando...'}
        </ThemedText>
        {lastCheck && (
          <ThemedText>Último check: {lastCheck}</ThemedText>
        )}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
