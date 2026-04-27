import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';

export default function SakhiScreen() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey! I'm Sakhi 🌸 I'm here to listen — no judgment, ever. How are you feeling today?", isBot: true },
  ]);

  const sendMessage = () => {
    if (message.trim() === '') return;

    const userMsg = { id: messages.length + 1, text: message, isBot: false };
    const botMsg = { id: messages.length + 2, text: "I hear you 💜 You're not alone. I'm always here with you. Would you like some calming tips or just want to talk?", isBot: true };

    setMessages([...messages, userMsg, botMsg]);
    setMessage('');
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.avatar}>🌸</Text>
        <View>
          <Text style={styles.name}>Sakhi</Text>
          <Text style={styles.status}>Online · Non-judgmental · Safe</Text>
        </View>
      </View>

      {/* Chat messages */}
      <ScrollView style={styles.chatBody}>
        {messages.map((msg) => (
          <View key={msg.id} style={[styles.msgBubble, msg.isBot ? styles.botBubble : styles.userBubble]}>
            <Text style={[styles.msgText, msg.isBot ? styles.botText : styles.userText]}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Talk to Sakhi..."
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendIcon}>→</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, paddingTop: 50, borderBottomWidth: 0.5, borderBottomColor: '#eee' },
  avatar: { fontSize: 36 },
  name: { fontSize: 16, fontWeight: '500', color: '#333' },
  status: { fontSize: 12, color: '#1D9E75', marginTop: 2 },
  chatBody: { flex: 1, padding: 16 },
  msgBubble: { maxWidth: '80%', padding: 12, borderRadius: 16, marginBottom: 12 },
  botBubble: { backgroundColor: '#f5f5f5', alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  userBubble: { backgroundColor: '#D4537E', alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  msgText: { fontSize: 14, lineHeight: 20 },
  botText: { color: '#333' },
  userText: { color: 'white' },
  inputRow: { flexDirection: 'row', padding: 12, borderTopWidth: 0.5, borderTopColor: '#eee', gap: 8, alignItems: 'center' },
  input: { flex: 1, padding: 10, borderRadius: 20, backgroundColor: '#f5f5f5', fontSize: 14 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#D4537E', alignItems: 'center', justifyContent: 'center' },
  sendIcon: { color: 'white', fontSize: 18 },
});