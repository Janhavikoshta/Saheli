import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useState } from 'react';

export default function ProfileScreen() {
  const [appLock, setAppLock] = useState(true);
  const [stealthMode, setStealthMode] = useState(false);
  const [encryption, setEncryption] = useState(true);
  const [noAds, setNoAds] = useState(true);

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.avatar}>👩</Text>
        <Text style={styles.name}>Janhavi Koshta</Text>
        <Text style={styles.sub}>Member since April 2026 · Cycle: 28 days</Text>
      </View>

      <View style={styles.body}>

        {/* Privacy Section */}
        <Text style={styles.sectionTitle}>PRIVACY & SECURITY</Text>

        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <Text style={styles.settingIcon}>🔒</Text>
            <View>
              <Text style={styles.settingLabel}>App lock</Text>
              <Text style={styles.settingSub}>PIN / biometric</Text>
            </View>
          </View>
          <Switch value={appLock} onValueChange={setAppLock} trackColor={{ true: '#D4537E' }} />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <Text style={styles.settingIcon}>🕵️</Text>
            <View>
              <Text style={styles.settingLabel}>Stealth mode</Text>
              <Text style={styles.settingSub}>Hidden app icon</Text>
            </View>
          </View>
          <Switch value={stealthMode} onValueChange={setStealthMode} trackColor={{ true: '#D4537E' }} />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <Text style={styles.settingIcon}>🔐</Text>
            <View>
              <Text style={styles.settingLabel}>End-to-end encryption</Text>
              <Text style={styles.settingSub}>All data encrypted</Text>
            </View>
          </View>
          <Switch value={encryption} onValueChange={setEncryption} trackColor={{ true: '#D4537E' }} />
        </View>

        {/* Data Section */}
        <Text style={styles.sectionTitle}>DATA & CONSENT</Text>

        <View style={styles.settingRow}>
          <View style={styles.settingLeft}>
            <Text style={styles.settingIcon}>📵</Text>
            <View>
              <Text style={styles.settingLabel}>No ads, no tracking</Text>
              <Text style={styles.settingSub}>Your data stays yours</Text>
            </View>
          </View>
          <Switch value={noAds} onValueChange={setNoAds} trackColor={{ true: '#D4537E' }} />
        </View>

        <TouchableOpacity style={styles.deleteBtn}>
          <Text style={styles.deleteText}>🗑 Delete all my data</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { alignItems: 'center', padding: 24, paddingTop: 50, backgroundColor: '#FBEAF0' },
  avatar: { fontSize: 48, marginBottom: 8 },
  name: { fontSize: 18, fontWeight: '500', color: '#333' },
  sub: { fontSize: 13, color: '#888', marginTop: 4 },
  body: { padding: 20 },
  sectionTitle: { fontSize: 11, color: '#aaa', fontWeight: '500', marginTop: 20, marginBottom: 10, letterSpacing: 0.5 },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 0.5, borderBottomColor: '#eee' },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  settingIcon: { fontSize: 20, width: 28, textAlign: 'center' },
  settingLabel: { fontSize: 14, color: '#333' },
  settingSub: { fontSize: 12, color: '#888', marginTop: 2 },
  deleteBtn: { marginTop: 24, padding: 14, borderRadius: 12, borderWidth: 0.5, borderColor: '#E24B4A', alignItems: 'center' },
  deleteText: { fontSize: 14, color: '#E24B4A', fontWeight: '500' },
});