import Navbar from "@/components/todo/navbar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { CheckCircle, Circle, Edit3, Plus, Trash2 } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface TaskItem {
  id: string;
  objective: string;
  details: string;
  date: string;
  intensity: string;
  completed: boolean;
}

export default function Task() {
  const router = useRouter();
  const isFocused = useIsFocused();

  const [todayTasks, setTodayTasks] = useState<TaskItem[]>([]);
  const [upcomingTasks, setUpcomingTasks] = useState<TaskItem[]>([]);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isSelecting, setIsSelecting] = useState(false);

  const loadTasks = async () => {
    try {
      const data = await AsyncStorage.getItem("tasks");
      if (data) {
        const allTasks: TaskItem[] = JSON.parse(data);

        const now = new Date();
        const todayStr = now.toISOString().split("T")[0];

        // TAMBAHKAN FILTER completed !== true DI SINI
        const today = allTasks.filter(
          (t) => t.date === todayStr && t.completed !== true,
        );
        const upcoming = allTasks.filter(
          (t) => t.date > todayStr && t.completed !== true,
        );

        setTodayTasks(today);
        setUpcomingTasks(upcoming);
      }
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    if (isFocused) {
      loadTasks();
      setSelectedIds([]);
      setIsSelecting(false);
    }
  }, [isFocused]);

  const handleHold = (id: string) => {
    setIsSelecting(true);
    setSelectedIds([id]);
  };

  const handlePress = (item: TaskItem) => {
    if (isSelecting) {
      if (selectedIds.includes(item.id)) {
        const nextIds = selectedIds.filter((id) => id !== item.id);
        setSelectedIds(nextIds);
        if (nextIds.length === 0) {
          setIsSelecting(false);
        }
      } else {
        setSelectedIds([...selectedIds, item.id]);
      }
    }
  };

  const deleteSelectedIds = async () => {
    Alert.alert(
      "Hapus Task",
      `Apakah kamu yakin ingin menghapus task ${selectedIds.length}?`,
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Hapus",
          style: "destructive",
          onPress: async () => {
            try {
              const data = await AsyncStorage.getItem("tasks");
              if (data) {
                const allTasks: TaskItem[] = JSON.parse(data);
                const filtered = allTasks.filter(
                  (t) => !selectedIds.includes(t.id),
                );

                await AsyncStorage.setItem("tasks", JSON.stringify(filtered));

                // update state
                setSelectedIds([]);
                setIsSelecting(false);
                loadTasks();
              }
            } catch (e) {
              console.log(e);
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F9FB" }}>
      {isSelecting ? (
        <View style={{ padding: 20, gap: 15, backgroundColor: "#fff" }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <TouchableOpacity
              onPress={() => {
                setIsSelecting(false);
                setSelectedIds([]);
              }}
            >
              <Text
                style={{ color: "#ff1f1f", fontWeight: "700", fontSize: 18 }}
              >
                Batal
              </Text>
            </TouchableOpacity>

            <Text style={{ fontWeight: "600", fontSize: 16 }}>
              {selectedIds.length} terpilih
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              gap: 15,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <TouchableOpacity
              style={{
                alignSelf: "flex-start",
                opacity: selectedIds.length === 1 ? 1 : 0.3,
              }}
              onPress={() => {
                if (selectedIds.length === 1) {
                  router.push({
                    pathname: "/[id]",
                    params: { id: selectedIds[0] },
                  });
                }
              }}
              disabled={selectedIds.length !== 1}
            >
              <Edit3 size={22} color={"#223fff"} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={deleteSelectedIds}
              style={{ alignSelf: "flex-end" }}
            >
              <Trash2 size={22} color={"#ff1f1f"} />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <Navbar name="Kinetic Flow" />
      )}

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
      >
        {/* Header - Daily Momentum (Statik dulu sesuai permintaan) */}
        <View style={{ marginTop: 24, marginBottom: 30 }}>
          <Text
            style={{
              fontSize: 12,
              fontWeight: "600",
              color: "#8E8E93",
              letterSpacing: 0.5,
            }}
          >
            DAILY MOMENTUM
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "baseline",
              marginTop: 8,
            }}
          >
            <Text
              style={{ fontSize: 56, fontWeight: "bold", color: "#1C1C1E" }}
            >
              84%
            </Text>
            <View style={{ marginLeft: 16 }}>
              <Text
                style={{ fontSize: 16, fontWeight: "bold", color: "#7C73E6" }}
              >
                Focusing
              </Text>
              <Text style={{ fontSize: 12, color: "#8E8E93" }}>
                5 of 6 tasks done
              </Text>
            </View>
          </View>
        </View>

        {/* Today Section */}
        <View style={{ marginBottom: 32 }}>
          <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 16 }}>
            Today
          </Text>

          {todayTasks.length === 0 ? (
            // FIX: Properti color harus di dalam style
            <Text style={{ color: "#8E8E93" }}>No tasks for today</Text>
          ) : null}

          {todayTasks.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                onLongPress={() => handleHold(item.id)}
                onPress={() => {
                  if (isSelecting) {
                    handlePress(item);
                  } else {
                    // Panggil taskDetail dan kirim ID-nya
                    router.push({
                      pathname: "/taskDetails",
                      params: { id: item.id },
                    });
                  }
                }}
                activeOpacity={0.7}
                style={{
                  backgroundColor: isSelected ? "#F0EEFF" : "#fff",
                  padding: 20,
                  borderRadius: 20,
                  marginBottom: 12,
                  borderWidth: isSelected ? 2 : 0,
                  borderColor: "#7C73E6",
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  {isSelecting ? (
                    isSelected ? (
                      <CheckCircle size={24} color="#7C73E6" />
                    ) : (
                      <Circle size={24} color="#C7C7CC" />
                    )
                  ) : (
                    <Circle size={24} color="#C7C7CC" />
                  )}
                  <View style={{ marginLeft: 16 }}>
                    <View
                      style={{
                        backgroundColor:
                          item.intensity === "High Priority"
                            ? "#FFCFE5"
                            : "#DDE0FF",
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 6,
                        marginBottom: 4,
                        alignSelf: "flex-start",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 10,
                          fontWeight: "bold",
                          color:
                            item.intensity === "High Priority"
                              ? "#FF2D55"
                              : "#7C73E6",
                        }}
                      >
                        {item.intensity.toUpperCase()}
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 16,
                        fontWeight: "600",
                        color: "#1C1C1E",
                      }}
                    >
                      {item.objective}
                    </Text>
                    <Text style={{ fontSize: 12, color: "#8E8E93" }}>
                      {item.details}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Upcoming Section */}
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 16 }}>
            Upcoming
          </Text>
          {upcomingTasks.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                onLongPress={() => handleHold(item.id)}
                onPress={() => {
                  if (isSelecting) {
                    handlePress(item);
                  } else {
                    // Panggil taskDetail dan kirim ID-nya
                    router.push({
                      pathname: "/taskDetails",
                      params: { id: item.id },
                    });
                  }
                }}
                style={{
                  backgroundColor: isSelected ? "#F0EEFF" : "#EFF1F5",
                  padding: 20,
                  borderRadius: 20,
                  marginBottom: 12,
                  borderWidth: isSelected ? 2 : 0,
                  borderColor: "#7C73E6",
                }}
              >
                <Text
                  style={{ fontSize: 10, fontWeight: "bold", color: "#8E8E93" }}
                >
                  {item.date}
                </Text>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "bold",
                    color: "#1C1C1E",
                    marginTop: 8,
                  }}
                >
                  {item.objective}
                </Text>
                <Text style={{ fontSize: 14, color: "#8E8E93", marginTop: 8 }}>
                  {item.details}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      {!isSelecting && (
        <TouchableOpacity
          onPress={() => router.push("/todo")}
          style={{
            position: "absolute",
            right: 20,
            bottom: 40,
            backgroundColor: "#7C73E6",
            width: 64,
            height: 64,
            borderRadius: 32,
            alignItems: "center",
            justifyContent: "center",
            elevation: 5,
          }}
        >
          <Plus size={32} color="white" />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}
