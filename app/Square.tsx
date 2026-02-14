import { useRouter } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, TextInput, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useState } from "react";

export default function Square() {
    const router = useRouter();
    const [width, setWidth] = useState("");
    const [length, setLength] = useState("");
    const [area, setArea] = useState(0);

    function calSquare() {
        const w = parseFloat(width) || 0;
        const l = parseFloat(length) || 0;
        setArea(w * l);
    }

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>

                {/* ผลลัพธ์ในรูปแบบการ์ดสีเขียว */}
                <View style={styles.resultCard}>
                    <Text style={styles.resultLabel}>พื้นที่ทั้งหมด (Area)</Text>
                    <Text style={styles.resultValue}>
                        {area.toLocaleString()} <Text style={styles.unitText}>ตร.ซม.</Text>
                    </Text>
                    <Text style={styles.formulaHint}>กว้าง {width || 0} × ยาว {length || 0}</Text>
                </View>

                <View style={styles.inputSection}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>ความกว้าง (Width - cm)</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="กรอกความกว้าง..."
                            keyboardType="numeric"
                            value={width}
                            onChangeText={setWidth}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>ความยาว (Length - cm)</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="กรอกความยาว..."
                            keyboardType="numeric"
                            value={length}
                            onChangeText={setLength}
                        />
                    </View>

                    <TouchableOpacity 
                        style={styles.calcButton} 
                        onPress={calSquare}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.buttonText}>คำนวณพื้นที่</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.backButton} 
                        onPress={() => router.back()}
                    >
                        <Text style={styles.backButtonText}>ย้อนกลับไปหน้าหลัก</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F0FDF4", // พื้นหลังเขียวอ่อนมากๆ ดูสบายตา
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 25,
    },
    mainTitle: {
        fontSize: 26,
        fontWeight: "800",
        color: "#065F46", // เขียวเข้ม
        textAlign: "center",
        marginBottom: 30,
    },
    resultCard: {
        backgroundColor: "#10B981", // เขียวมินต์สดใส
        padding: 25,
        borderRadius: 24,
        alignItems: "center",
        marginBottom: 30,
        elevation: 8,
        shadowColor: "#10B981",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
    },
    resultLabel: {
        color: "#D1FAE5",
        fontSize: 16,
        fontWeight: "600",
    },
    resultValue: {
        color: "white",
        fontSize: 42,
        fontWeight: "bold",
        marginVertical: 5,
    },
    unitText: {
        fontSize: 18,
        fontWeight: "400",
    },
    formulaHint: {
        color: "#D1FAE5",
        fontSize: 14,
        fontStyle: "italic",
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
        color: "#374151",
        marginBottom: 8,
        paddingLeft: 4,
    },
    textInput: {
        backgroundColor: "white",
        borderWidth: 1.5,
        borderColor: "#D1D5DB",
        borderRadius: 16,
        padding: 16,
        fontSize: 18,
        color: "#1F2937",
    },
    calcButton: {
        backgroundColor: "#059669", // เขียวเข้มปานกลาง
        padding: 18,
        borderRadius: 16,
        alignItems: "center",
        marginTop: 10,
    },
    buttonText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },
    backButton: {
        marginTop: 20,
        alignItems: "center",
    },
    backButtonText: {
        color: "#6B7280",
        fontSize: 15,
        textDecorationLine: "underline",
    }
});