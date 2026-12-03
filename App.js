import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.badge}>LHU // LAB 01</Text>
          <Text style={styles.statusDot}>● ONLINE</Text>
        </View>

        <Text style={styles.titleText}>CHU SỸ PHƯƠNG NAM</Text>
        <Text style={styles.subtitle}>&gt; STUDENT_PROFILE.SYS</Text>

        <View style={styles.divider} />

        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>MSSV</Text>
            <Text style={styles.valueNeon}>124001948</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>LỚP</Text>
            <Text style={styles.value}>24AI111</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>TRƯỜNG</Text>
            <Text style={styles.value}>Đại học Lạc Hồng</Text>
          </View>
        </View>
      </View>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#09090B',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#12121A',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1.5,
    borderColor: '#00F0FF',
    shadowColor: '#00F0FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  badge: {
    backgroundColor: 'rgba(255, 42, 133, 0.15)',
    color: '#FF2A85',
    borderWidth: 1,
    borderColor: '#FF2A85',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusDot: {
    color: '#00F0FF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  titleText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#F8FAFC',
    letterSpacing: 1,
    textShadowColor: '#00F0FF',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 13,
    color: '#FF2A85',
    fontWeight: '600',
    letterSpacing: 1.5,
    marginTop: 6,
  },
  divider: {
    height: 1.5,
    backgroundColor: '#FF2A85',
    marginVertical: 18,
    opacity: 0.7,
  },
  infoContainer: {
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1A1A26',
    borderLeftWidth: 3,
    borderLeftColor: '#00F0FF',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1,
  },
  value: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  valueNeon: {
    fontSize: 14,
    fontWeight: '800',
    color: '#00F0FF',
  },
});