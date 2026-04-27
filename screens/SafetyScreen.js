import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function SafetyScreen() {
  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Safety Shield 🛡</Text>
        <Text style={styles.sub}>Your silent guardian — always ready</Text>
      </View>

      {/* SOS Button */}
      <View style={styles.sosContainer}>
        <TouchableOpacity style={styles.sosButton}>
          <Text style={styles.sosIcon}>🆘</Text>
          <Text style={styles.sosText}>SOS</Text>
        </TouchableOpacity>
      </View>

      {/* Safety Score */}
      <View style={styles.scoreCard}>
        <Text style={styles.scoreNum}>82</Text>
        <View>
          <Text style={styles.scoreLabel}>Safety score</Text>
          <Text style={styles.scoreSub}>Based on location, time & mood</Text>
        </View>
      </View>

      {/* Tip */}
      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>Stealth tip 💡</Text>
        <Text style={styles.tipText}>Triple press volume button to silently activate SOS — no screen needed.</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { backgroundColor: '#FCEBEB', padding: 20, paddingTop: 50 },
  title: { fontSize: 22, fontWeight: '500', color: '#A32D2D' },
  sub: { fontSize: 13, color: '#888', marginTop: 4 },
  sosContainer: { alignItems: 'center', marginTop: 40 },
  sosButton: { width: 140, height: 140, borderRadius: 70, backgroundColor: '#E24B4A', alignItems: 'center', justifyContent: 'center', shadowColor: '#E24B4A', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.4, shadowRadius: 20, elevation: 10 },
  sosIcon: { fontSize: 40 },
  sosText: { fontSize: 16, fontWeight: '500', color: 'white', marginTop: 4, letterSpacing: 2 },
  scoreCard: { flexDirection: 'row', alignItems: 'center', gap: 16, margin: 20, padding: 16, borderRadius: 14, borderWidth: 0.5, borderColor: '#eee' },
  scoreNum: { fontSize: 40, fontWeight: '500', color: '#1D9E75' },
  scoreLabel: { fontSize: 14, fontWeight: '500', color: '#333' },
  scoreSub: { fontSize: 12, color: '#888', marginTop: 2 },
  tipCard: { margin: 20, padding: 14, backgroundColor: '#FAEEDA', borderRadius: 12 },
  tipTitle: { fontSize: 14, fontWeight: '500', color: '#854F0B' },
  tipText: { fontSize: 13, color: '#633806', marginTop: 6, lineHeight: 20 },
});