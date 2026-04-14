import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Edit3,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TaskDetail() {
  const { id } = useLocalSearchParams(); // Ambil ID dari URL
  const router = useRouter();
  const [task, setTask] = useState<any>(null);

  useEffect(() => {
    const fetchTask = async () => {
      const data = await AsyncStorage.getItem("tasks");
      if (data) {
        const allTasks = JSON.parse(data);
        const found = allTasks.find((t: any) => t.id === id);
        setTask(found);
      }
    };
    fetchTask();
  }, [id]);

  const onMarkComplete = async () => {
    try {
      const data = await AsyncStorage.getItem("tasks");
      if (data) {
        let allTasks = JSON.parse(data);
        // Update task ini jadi completed
        allTasks = allTasks.map((t: any) =>
          t.id === id ? { ...t, completed: true } : t,
        );
        await AsyncStorage.setItem("tasks", JSON.stringify(allTasks));
        Alert.alert("Mantap!", "Task berhasil dipindahkan ke Archive.");
        router.replace("/(task)/archive"); // Langsung arahin ke Archive
      }
    } catch (e) {
      console.log(e);
    }
  };

  if (!task) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F9FB" }}>
      <View
        style={{
          padding: 20,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color="#1C1C1E" />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "700" }}>Detail</Text>
        {/* Ganti baris ini di TaskDetail lo */}
        {!task.completed ? (
          <TouchableOpacity onPress={() => router.push(`/${id}` as any)}>
            <Edit3 size={22} color="#1C1C1E" />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 22 }} />
        )}
      </View>

      <ScrollView contentContainerStyle={{ padding: 24 }}>
        <View
          style={{
            backgroundColor: "#FFCFE5",
            paddingHorizontal: 12,
            paddingVertical: 4,
            borderRadius: 8,
            alignSelf: "flex-start",
            marginBottom: 15,
          }}
        >
          <Text style={{ color: "#FF2D55", fontWeight: "bold", fontSize: 12 }}>
            {task.intensity.toUpperCase()}
          </Text>
        </View>

        <Text style={{ fontSize: 32, fontWeight: "bold", marginBottom: 20 }}>
          {task.objective}
        </Text>

        <View style={{ flexDirection: "row", gap: 20, marginBottom: 30 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Calendar size={18} color="#7C73E6" />
            <Text style={{ color: "#8E8E93" }}>{task.date}</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Clock size={18} color="#7C73E6" />
            <Text style={{ color: "#8E8E93" }}>04:00 PM</Text>
          </View>
        </View>

        <Text
          style={{
            fontSize: 14,
            fontWeight: "bold",
            color: "#8E8E93",
            marginBottom: 10,
          }}
        >
          PROJECT SCOPE
        </Text>
        <Text style={{ fontSize: 16, color: "#48484A", lineHeight: 24 }}>
          {task.details}
        </Text>
      </ScrollView>

      {/* Button di bawah sesuai gambar lo */}
      {!task.completed && (
        <View style={{ padding: 20, flexDirection: "row", gap: 15 }}>
          <TouchableOpacity
            onPress={onMarkComplete}
            style={{
              flex: 1,
              backgroundColor: "#7C73E6",
              height: 60,
              borderRadius: 20,
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "row",
              gap: 10,
            }}
          >
            <CheckCircle2 color="white" size={20} />
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 16 }}>
              Mark as Complete
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* OPSIONAL: Kalau sudah complete, kasih indikator teks aja */}
      {task.completed && (
        <View style={{ padding: 20, alignItems: "center" }}>
          <Text style={{ color: "#7C73E6", fontWeight: "bold" }}>
            Task ini sudah selesai ✓
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}
