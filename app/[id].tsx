import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
    Bike,
    Circle,
    Footprints,
    Rocket,
    X
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
    Alert,
    SafeAreaView,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Calendar } from "react-native-calendars";

export default function EditTask() {
  const { id } = useLocalSearchParams(); // Ambil ID dari URL detail
  const router = useRouter();

  const [objective, setObjective] = useState("");
  const [details, setDetails] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedInten, setSelectedInten] = useState("Steady Pace");

  // 1. Ambil data lama berdasarkan ID
  useEffect(() => {
    const loadTaskData = async () => {
      try {
        const data = await AsyncStorage.getItem("tasks");
        if (data) {
          const allTasks = JSON.parse(data);
          const taskToEdit = allTasks.find((t: any) => t.id === id);

          if (taskToEdit) {
            setObjective(taskToEdit.objective);
            setDetails(taskToEdit.details);
            setSelectedDate(taskToEdit.date);
            setSelectedInten(taskToEdit.intensity);
          }
        }
      } catch (e) {
        console.log(e);
      }
    };
    loadTaskData();
  }, [id]);

  // 2. Logik Update (Hampir sama kyk Save, tapi map data)
  const updateTask = async () => {
    if (!objective || !selectedDate) {
      Alert.alert("Waduh", "Isi objective dan tanggal dulu bos!");
      return;
    }

    try {
      const existTasks = await AsyncStorage.getItem("tasks");
      if (existTasks) {
        const tasks = JSON.parse(existTasks);

        // Update array: cari ID yang cocok, ganti isinya
        const updatedTasks = tasks.map((t: any) => {
          if (t.id === id) {
            return {
              ...t, // tetep pertahanin data lama (misal status 'completed')
              objective,
              details,
              date: selectedDate,
              intensity: selectedInten,
            };
          }
          return t;
        });

        await AsyncStorage.setItem("tasks", JSON.stringify(updatedTasks));
        Alert.alert("Berhasil", "Task lo udah diupdate!");
        router.back(); // Balik ke detail atau list
      }
    } catch (e) {
      console.log(e);
    }
  };

  const intens = [
    {
      id: "High Priority",
      name: "High Priority",
      IconComponent: Rocket,
      activeColor: "#FF3B30",
    },
    {
      id: "Steady Pace",
      name: "Steady Pace",
      IconComponent: Bike,
      activeColor: "#ff9100",
    },
    {
      id: "Low Focus",
      name: "Low Focus",
      IconComponent: Footprints,
      activeColor: "#34C759",
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F9FB" }}>
      {/* Navbar Edit */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingVertical: 15,
          backgroundColor: "white",
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <X size={24} color="#8E8E93" />
        </TouchableOpacity>
        <Text style={{ fontSize: 16, fontWeight: "700", color: "#1C1C1E" }}>
          Edit Task
        </Text>
        <TouchableOpacity onPress={updateTask}>
          <Text style={{ color: "#7C73E6", fontWeight: "700" }}>Update</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Input fields kodingannya sama persis kyk Todo.tsx lo... */}
        <View style={{ marginBottom: 20 }}>
          <Text
            style={{
              fontSize: 10,
              fontWeight: "bold",
              color: "#8E8E93",
              marginBottom: 8,
            }}
          >
            THE OBJECTIVE
          </Text>
          <TextInput
            value={objective}
            onChangeText={setObjective}
            placeholder="What needs to be done?"
            style={{
              backgroundColor: "#F1F2F4",
              padding: 16,
              borderRadius: 16,
            }}
          />
        </View>

        <View style={{ marginBottom: 24 }}>
          <Text
            style={{
              fontSize: 10,
              fontWeight: "bold",
              color: "#8E8E93",
              marginBottom: 8,
            }}
          >
            CONTENT & DETAILS
          </Text>
          <TextInput
            value={details}
            onChangeText={setDetails}
            multiline
            numberOfLines={4}
            style={{
              backgroundColor: "#F1F2F4",
              padding: 16,
              borderRadius: 20,
              textAlignVertical: "top",
              height: 100,
            }}
          />
        </View>

        {/* Timeline (Calendar) */}
        <View
          style={{
            backgroundColor: "white",
            padding: 16,
            borderRadius: 24,
            marginBottom: 16,
          }}
        >
          <Calendar
            theme={{
              selectedDayBackgroundColor: "#7C73E6",
              todayTextColor: "#7C73E6",
            }}
            onDayPress={(day) => setSelectedDate(day.dateString)}
            markedDates={{ [selectedDate]: { selected: true } }}
          />
        </View>

        {/* Intensity Selection */}
        <View
          style={{
            backgroundColor: "white",
            padding: 16,
            borderRadius: 24,
            marginBottom: 40,
          }}
        >
          {intens.map((item) => {
            const isActive = selectedInten === item.id;
            const Icon = item.IconComponent;
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => setSelectedInten(item.id)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: isActive ? "white" : "#F8F9FB",
                  padding: 16,
                  borderRadius: 16,
                  borderWidth: 1.5,
                  borderColor: isActive ? "#7C73E6" : "transparent",
                  marginBottom: 8,
                }}
              >
                {isActive ? (
                  <View
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 11,
                      backgroundColor: "#7C73E6",
                    }}
                  />
                ) : (
                  <Circle size={22} color="#C7C7CC" />
                )}
                <Text
                  style={{
                    marginLeft: 12,
                    flex: 1,
                    fontWeight: isActive ? "bold" : "600",
                  }}
                >
                  {item.name}
                </Text>
                <Icon
                  size={20}
                  color={isActive ? item.activeColor : "#8E8E93"}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={{ padding: 20, backgroundColor: "white" }}>
        <TouchableOpacity
          onPress={updateTask}
          style={{
            backgroundColor: "#7C73E6",
            padding: 18,
            borderRadius: 20,
            alignItems: "center",
          }}
        >
          <Text style={{ fontWeight: "700", color: "white" }}>
            Save Changes
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
