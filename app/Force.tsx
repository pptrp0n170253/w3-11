import { useRouter } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, TextInput, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useState } from "react";

export default function Force() {
    const router = useRouter();
    const [pressure, setPressure] = useState("");
    const [area, setArea] = useState("");
    const [force, setForce] = useState(0);

    function calForce() {
        // ใช้ parseFloat เพื่อรองรับทศนิยม และกัน Error กรณีค่าว่าง
        const p = parseFloat(pressure) || 0;
        const a = parseFloat(area) || 0;
        setForce(p * a);
    }

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.mainTitle}>คำนวณแรง (Force)</Text>
                
                {/* ส่วนแสดงผลลัพธ์ (Result Card) */}
                <View style={styles.resultCard}>
                    <Text style={styles.resultLabel}>แรงที่ได้ (Force)</Text>
                    <Text style={styles.resultValue}>{force.toLocaleString()} <Text style={styles.unitText}>N</Text></Text>
                </View>

                {/* ส่วนกรอกข้อมูล */}
                <View style={styles.inputSection}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>ความดัน (Pressure - Pa)</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="ตัวอย่าง: 100"
                            placeholderTextColor="#999"
                            keyboardType="numeric"
                            value={pressure}
                            onChangeText={setPressure}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>พื้นที่ (Area - m²)</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="ตัวอย่าง: 2"
                            placeholderTextColor="#999"
                            keyboardType="numeric"
                            value={area}
                            onChangeText={setArea}
                        />
                    </View>

                    <TouchableOpacity 
                        style={styles.calcButton} 
                        onPress={calForce}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.buttonText}>คำนวณค่า</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.backButton} 
                        onPress={() => router.back()}
                    >
                        <Text style={styles.backButtonText}>ย้อนกลับ</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8F9FA", // สีพื้นหลังเทาอ่อนมาก
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 25,
    },
    mainTitle: {
        fontSize: 28,
        fontWeight: "800",
        color: "#2D3436",
        textAlign: "center",
        marginBottom: 30,
    },
    resultCard: {
        backgroundColor: "#FF8C00", // สีส้มเข้ม
        padding: 30,
        borderRadius: 25,
        alignItems: "center",
        marginBottom: 30,
        elevation: 10,
        shadowColor: "#FF8C00",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
    },
    resultLabel: {
        color: "rgba(255,255,255,0.8)",
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 5,
    },
    resultValue: {
        color: "white",
        fontSize: 48,
        fontWeight: "bold",
    },
    unitText: {
        fontSize: 20,
        fontWeight: "400",
    },
    inputSection: {
        width: "100%",
    },
    inputGroup: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: "#636E72",
        marginBottom: 8,
        marginLeft: 5,
    },
    textInput: {
        backgroundColor: "white",
        borderWidth: 1.5,
        borderColor: "#E0E0E0",
        borderRadius: 15,
        padding: 15,
        fontSize: 18,
        color: "#2D3436",
    },
    calcButton: {
        backgroundColor: "#2D3436", // สีดำเข้มตัดกับส้ม
        padding: 18,
        borderRadius: 15,
        alignItems: "center",
        marginTop: 10,
    },
    buttonText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },
    backButton: {
        marginTop: 15,
        alignItems: "center",
    },
    backButtonText: {
        color: "#636E72",
        fontSize: 16,
        textDecorationLine: "underline",
    }
});