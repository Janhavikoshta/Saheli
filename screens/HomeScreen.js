import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const saveLog = () => {
    if (!selectedMood) {
      Alert.alert('Please select your mood first! 🌸');
      return;
    }
    Alert.alert('Saved! 🌸', 'Your log has been saved!');
    setSelectedMood(null);
    setSelectedSymptoms([]);
  };

  const moods = ['😊', '😴', '💪', '😢', '😠'];
  const symptoms = ['🌊 Flow', '💥 Cramps', '🤕 Headache', '😮‍💨 Fatigue'];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning, Janhavi 🌸</Text>
        <Text style={styles.subtext}>Day 14 of your cycle · Ovulation phase</Text>
      </View>
      <View style={styles.cycleCard}>
        <View style={styles.cycleRing}>
          <Text style={styles.cycleDay}>14</Text>
          <Text style={styles.cycleLabel}>day</Text>
        </View>
        <View style={styles.cycleInfo}>
          <Text style={styles.cycleTitle}>Next period in 14 days</Text>
          <Text style={styles.cycleSubtext}>Cycle length: 28 days</Text>
          <Text style={styles.cycleSubtext}>High energy phase!</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Ovulation window</Text>
          </View>
        </View>
      </View>
      <Text style={styles.sectionTitle}>HOW ARE YOU FEELING?</Text>
      <View style={styles.moodRow}>
        {moods.map((mood, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.moodPill, selectedMood === mood && styles.moodSelected]}
            onPress={() => setSelectedMood(mood)}
          >
            <Text style={styles.moodEmoji}>{mood}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.sectionTitle}>LOG SYMPTOMS</Text>
      <View style={styles.symptomGrid}>
        {symptoms.map((symptom, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.symptomChip, selectedSymptoms.includes(symptom) && styles.symptomSelected]}
            onPress={() => toggleSymptom(symptom)}
          >
            <Text style={styles.symptomText}>{symptom}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.insightCard}>
        <Text style={styles.insightTitle}>Saheli's insight for you 💚</Text>
        <Text style={styles.insightText}>
          You're in your peak energy phase. Great time for exercise and socializing!
        </Text>
      </View>
      <TouchableOpacity style={styles.saveBtn} onPress={saveLog}>
        <Text style={styles.saveBtnText}>Save Today's Log 🌸</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { backgroundColor: '#FBEAF0', padding: 20, paddingTop: 50 },
  greeting: { fontSize: 22, fontWeight: '500', color: '#333' },
  subtext: { fontSize: 13, color: '#888', marginTop: 4 },
  cycleCard: { flexDirection: 'row', margin: 16, padding: 16, backgroundColor: '#FBEAF0', borderRadius: 16, alignItems: 'center', gap: 16 },
  cycleRing: { width: 80, height: 80, borderRadius: 40, borderWidth: 6, borderColor: '#D4537E', alignItems: 'center', justifyContent: 'center' },
  cycleDay: { fontSize: 22, fontWeight: '500', color: '#D4537E' },
  cycleLabel: { fontSize: 9, color: '#D4537E' },
  cycleInfo: { flex: 1 },
  cycleTitle: { fontSize: 15, fontWeight: '500', color: '#333' },
  cycleSubtext: { fontSize: 13, color: '#888', marginTop: 2 },
  badge: { backgroundColor: '#F4C0D1', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginTop: 6, alignSelf: 'flex-start' },
  badgeText: { fontSize: 11, color: '#72243E', fontWeight: '500' },
  sectionTitle: { fontSize: 11, color: '#aaa', fontWeight: '500', marginLeft: 16, marginTop: 20, marginBottom: 10, letterSpacing: 0.5 },
  moodRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 8 },
  moodPill: { flex: 1, padding: 10, borderRadius: 20, backgroundColor: '#f5f5f5', alignItems: 'center', borderWidth: 1.5, borderColor: 'transparent' },
  moodSelected: { borderColor: '#D4537E', backgroundColor: '#FBEAF0' },
  moodEmoji: { fontSize: 22 },
  symptomGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 8 },
  symptomChip: { width: '47%', padding: 12, borderRadius: 12, backgroundColor: '#f5f5f5', borderWidth: 1, borderColor: '#eee' },
  symptomSelected: { backgroundColor: '#FBEAF0', borderColor: '#D4537E' },
  symptomText: { fontSize: 13, color: '#333' },
  insightCard: { margin: 16, padding: 14, backgroundColor: '#E1F5EE', borderRadius: 12 },
  insightTitle: { fontSize: 14, fontWeight: '500', color: '#085041' },
  insightText: { fontSize: 13, color: '#0F6E56', marginTop: 6, lineHeight: 20 },
  saveBtn: { margin: 16, padding: 16, backgroundColor: '#D4537E', borderRadius: 12, alignItems: 'center', marginBottom: 40 },
  saveBtnText: { color: 'white', fontSize: 15, fontWeight: '500' },
});