import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import {
    AlertCircle,
    Bike,
    Calendar as CalendarIcon,
    Circle,
    Footprints,
    Rocket,
    X,
} from "lucide-react-native";
import React, { useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Calendar } from "react-native-calendars";

export default function Todo() {
  const router = useRouter();

  const [objective, setObjective] = useState("");
  const [details, setDetails] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedInten, setSelectedInten] = useState("Steady Pace");

  const saveTask = async () => {
    if (!objective || !selectedDate) {
      alert("Isi objective dan tanggal terlebih dahulu");
      return;
    }

    try {
      const existTasks = await AsyncStorage.getItem("tasks");
      const tasks = existTasks ? JSON.parse(existTasks) : [];

      const newTask = {
        id: Date.now().toString(),
        objective,
        details,
        date: selectedDate,
        intensity: selectedInten,
        completed: false,
      };

      const updatedTasks = [...tasks, newTask];
      await AsyncStorage.setItem("tasks", JSON.stringify(updatedTasks));

      router.push("/task");
    } catch (e) {
      console.log(e);
    }
  };

  // Definisikan komponen ikon secara terpisah tanpa logik warna dulu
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
      {/* Custom Navbar */}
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
        <TouchableOpacity onPress={() => router.push("/(task)/task")}>
          <X size={24} color="#8E8E93" />
        </TouchableOpacity>
        <Text style={{ fontSize: 16, fontWeight: "700", color: "#1C1C1E" }}>
          New Task
        </Text>
        <TouchableOpacity onPress={saveTask}>
          <Text style={{ color: "#7C73E6", fontWeight: "700" }}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Header Text */}
        <View style={{ marginBottom: 24 }}>
          <Text
            style={{
              fontSize: 12,
              fontWeight: "bold",
              color: "#7C73E6",
              letterSpacing: 1,
              marginBottom: 8,
            }}
          >
            TASK CREATION
          </Text>
          <Text
            style={{
              fontSize: 32,
              fontWeight: "bold",
              color: "#1C1C1E",
              lineHeight: 38,
            }}
          >
            Define your{"\n"}next move.
          </Text>
        </View>

        {/* Input Objective & Details (Singkat saja untuk fokus ke logik) */}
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
            placeholderTextColor={"#8E8E93"}
            style={{
              backgroundColor: "#F1F2F4",
              padding: 16,
              borderRadius: 16,
              fontSize: 14,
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
            placeholder="Add any specific requirements or links..."
            placeholderTextColor={"#8E8E93"}
            multiline
            numberOfLines={4}
            style={{
              backgroundColor: "#F1F2F4",
              padding: 16,
              borderRadius: 20,
              fontSize: 14,
              textAlignVertical: "top",
              height: 100,
            }}
          />
        </View>

        {/* Timeline Section */}
        <View
          style={{
            backgroundColor: "white",
            padding: 16,
            borderRadius: 24,
            marginBottom: 16,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <View
              style={{
                backgroundColor: "#DDE0FF",
                padding: 8,
                borderRadius: 10,
              }}
            >
              <CalendarIcon size={20} color="#7C73E6" />
            </View>
            <Text
              style={{
                fontSize: 12,
                fontWeight: "bold",
                color: "#8E8E93",
                marginLeft: 12,
              }}
            >
              TIMELINE
            </Text>
          </View>
          <Calendar
            theme={{
              selectedDayBackgroundColor: "#7C73E6",
              todayTextColor: "#7C73E6",
              arrowColor: "#7C73E6",
            }}
            onDayPress={(day) => setSelectedDate(day.dateString)}
            markedDates={{
              [selectedDate]: { selected: true, disableTouchEvent: true },
            }}
          />
        </View>

        {/* Intensity Selection - LOGIK DIPERBAIKI DI SINI */}
        <View
          style={{
            backgroundColor: "white",
            padding: 16,
            borderRadius: 24,
            marginBottom: 40,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <View
              style={{
                backgroundColor: "#FFDEF0",
                padding: 8,
                borderRadius: 10,
              }}
            >
              <AlertCircle size={20} color="#FF2D55" />
            </View>
            <Text
              style={{
                fontSize: 12,
                fontWeight: "bold",
                color: "#8E8E93",
                marginLeft: 12,
              }}
            >
              INTENSITY
            </Text>
          </View>

          <View style={{ gap: 10 }}>
            {intens.map((item) => {
              const isActive = selectedInten === item.id;
              const Icon = item.IconComponent; // Ambil komponen ikonnya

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
                  }}
                >
                  {/* Custom Radio Button */}
                  {isActive ? (
                    <View
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 11,
                        backgroundColor: "#7C73E6",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <View
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: "white",
                        }}
                      />
                    </View>
                  ) : (
                    <Circle size={22} color="#C7C7CC" />
                  )}

                  <Text
                    style={{
                      marginLeft: 12,
                      color: isActive ? "#1C1C1E" : "#8E8E93",
                      fontWeight: isActive ? "bold" : "600",
                      flex: 1,
                    }}
                  >
                    {item.name}
                  </Text>

                  {/* Render Ikon dengan warna dinamis sesuai state aktif */}
                  <Icon
                    size={20}
                    fill={isActive ? item.activeColor : "transparent"}
                    color={isActive ? `${item.activeColor}33` : "#8E8E93"} // Ditambah "33" untuk opacity rendah (soft fill)
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Footer Buttons */}
      <View
        style={{
          flexDirection: "row",
          padding: 20,
          gap: 12,
          backgroundColor: "white",
        }}
      >
        <TouchableOpacity
          style={{
            flex: 1,
            padding: 18,
            borderRadius: 20,
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#F1F2F4",
          }}
        >
          <Text style={{ fontWeight: "700", color: "#8E8E93" }}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={saveTask}
          style={{
            flex: 2,
            backgroundColor: "#7C73E6",
            padding: 18,
            borderRadius: 20,
            alignItems: "center",
          }}
        >
          <Text style={{ fontWeight: "700", color: "white" }}>Save Task</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
