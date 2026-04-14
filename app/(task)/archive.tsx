import Navbar from "@/components/todo/navbar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { CheckCircle } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ArchiveScreen() {
  const [completedTasks, setCompletedTasks] = useState([]);
  const router = useRouter();

  const loadArchive = async () => {
    try {
      const data = await AsyncStorage.getItem("tasks");
      if (data) {
        const allTasks = JSON.parse(data);
        setCompletedTasks(allTasks.filter((t: any) => t.completed === true));
      }
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    loadArchive();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F9FB" }}>
      <Navbar name="Archive" />

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 40,
          paddingTop: 20,
        }}
      >
        <Text
          style={{
            fontSize: 10,
            fontWeight: "700",
            color: "#5D5FEF",
            letterSpacing: 1,
            marginBottom: 5,
          }}
        >
          TASK HISTORY
        </Text>
        <Text
          style={{
            fontSize: 34,
            fontWeight: "bold",
            color: "#1C1C1E",
            marginBottom: 10,
          }}
        >
          Completed
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 30,
          }}
        >
          <View style={{ flex: 1, height: 1, backgroundColor: "#E5E5EA" }} />
          <Text style={{ fontSize: 12, color: "#8E8E93", marginLeft: 10 }}>
            {completedTasks.length} Tasks Finished
          </Text>
        </View>

        {/* Section Today */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 15,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "700", color: "#1C1C1E" }}>
            Today
          </Text>
          <Text style={{ fontSize: 11, color: "#C7C7CC" }}>Dec 14, 2023</Text>
        </View>

        {completedTasks.map((item: any) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.7}
            onPress={() =>
              router.push({ pathname: "/taskDetails", params: { id: item.id } })
            }
            style={{
              backgroundColor: "#fff",
              padding: 20,
              borderRadius: 24,
              marginBottom: 12,
              flexDirection: "row",
              alignItems: "center",
              elevation: 2,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 10,
            }}
          >
            <CheckCircle
              size={24}
              color="#5D5FEF"
              fill="#5D5FEF"
              fillOpacity={0.1}
            />
            <View style={{ marginLeft: 15, flex: 1 }}>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: "600",
                  color: "#48484A",
                  marginBottom: 4,
                }}
              >
                {item.objective}
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: "700",
                  color: "#C7C7CC",
                  letterSpacing: 0.5,
                }}
              >
                {item.intensity ? item.intensity.toUpperCase() : "GENERAL"} • 1H
                15M
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Banner Efficiency Report */}
        <View
          style={{
            backgroundColor: "#5D5FEF",
            borderRadius: 30,
            padding: 25,
            marginTop: 20,
          }}
        >
          <Text
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: 10,
              fontWeight: "700",
              letterSpacing: 1,
              marginBottom: 10,
            }}
          >
            EFFICIENCY REPORT
          </Text>
          <Text
            style={{
              color: "#fff",
              fontSize: 22,
              fontWeight: "600",
              lineHeight: 28,
            }}
          >
            You're 15% more productive than last week.
          </Text>

          <View style={{ flexDirection: "row", gap: 12, marginTop: 20 }}>
            <View
              style={{
                flex: 1,
                backgroundColor: "rgba(255,255,255,0.15)",
                borderRadius: 20,
                padding: 15,
              }}
            >
              <Text
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: 8,
                  fontWeight: "800",
                }}
              >
                STREAK
              </Text>
              <Text
                style={{
                  color: "#fff",
                  fontSize: 20,
                  fontWeight: "bold",
                  marginTop: 5,
                }}
              >
                12
              </Text>
              <Text style={{ color: "#fff", fontSize: 14, fontWeight: "600" }}>
                Days
              </Text>
            </View>
            <View
              style={{
                flex: 1,
                backgroundColor: "rgba(255,255,255,0.15)",
                borderRadius: 20,
                padding: 15,
              }}
            >
              <Text
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontSize: 8,
                  fontWeight: "800",
                }}
              >
                VELOCITY
              </Text>
              <Text
                style={{
                  color: "#fff",
                  fontSize: 20,
                  fontWeight: "bold",
                  marginTop: 5,
                }}
              >
                4.2
              </Text>
              <Text style={{ color: "#fff", fontSize: 14, fontWeight: "600" }}>
                Tasks/Day
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
