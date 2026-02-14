import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from "react-native";
import { useRouter } from "expo-router";

export default function App() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* ปรับสี Status Bar ให้เข้ากับธีม */}
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.headerContainer}>
        <Text style={styles.mainTitle}>ยินดีต้อนรับ</Text>
        <Text style={styles.subTitle}>กรุณาเลือกเมนูที่ต้องการ</Text>
      </View>

      <View style={styles.buttonContainer}>
        {/* ปุ่มที่ 1 */}
        <TouchableOpacity 
          style={styles.cardButton} 
          activeOpacity={0.7}
          onPress={() => router.navigate('/Square')}
        >
          <Text style={styles.buttonEmoji}>⏹️</Text>
          <Text style={styles.buttonText}>ไปหน้า Square</Text>
        </TouchableOpacity>

        {/* ปุ่มที่ 2 */}
        <TouchableOpacity 
          style={[styles.cardButton, styles.secondaryButton]} 
          activeOpacity={0.7}
          onPress={() => router.navigate('/Force')}
        >
          <Text style={styles.buttonEmoji}>🚀</Text>
          <Text style={styles.buttonText}>ไปหน้า Force</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5EE", // สี Seashell (สว่างกว่า lightsalmon เล็กน้อย ดูแพงกว่า)
    paddingHorizontal: 30,
    justifyContent: "center",
  },
  headerContainer: {
    marginBottom: 50,
    alignItems: "center",
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#333",
    letterSpacing: 0.5,
  },
  subTitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 8,
  },
  buttonContainer: {
    gap: 16, // ระยะห่างระหว่างปุ่ม
  },
  cardButton: {
    backgroundColor: "#FFA07A", // Light Salmon
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 25,
    borderRadius: 20,
    // เงาสำหรับ iOS
    shadowColor: "#FFA07A",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    // เงาสำหรับ Android
    elevation: 8,
  },
  secondaryButton: {
    backgroundColor: "#FF8C00", // Dark Orange เพื่อให้ดูแตกต่าง
    shadowColor: "#FF8C00",
  },
  buttonEmoji: {
    fontSize: 24,
    marginRight: 15,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFF",
  },
});