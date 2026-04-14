import { useRouter } from "expo-router";
import {
  Bell,
  ChevronRight,
  Moon,
  ShieldCheck,
  Sun,
  User,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function profile() {
  const router = useRouter();

  const [isDark, setIsDark] = useState(false);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f8f9fa" }}>
      <ScrollView
        contentContainerStyle={{
          padding: 20,
          justifyContent: "center",
          alignItems: "center",
          gap: 20,
        }}
      >
        <View
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 2, height: 2 },
            shadowOpacity: 0.7,
            shadowRadius: 30,
            elevation: 10,
            width: 120,
            height: 120,
            borderRadius: 100,
            alignSelf: "center",
          }}
        >
          <Image
            source={require("@/assets/images/bajakanEnjoyer.png")}
            style={{
              width: 120,
              height: 120,
              borderRadius: 100,
              borderBottomWidth: 6,
              borderColor: "#fff",
            }}
          />
        </View>
        <View style={{ gap: 10, marginTop: 20, alignItems: "center" }}>
          <Text style={{ fontSize: 28, fontWeight: "900" }}>SomeWan</Text>
          <Text style={{ fontSize: 20, color: "gray" }}>
            some.wan@smartnote.ai
          </Text>
          <Text
            style={{
              backgroundColor: "#6C9FFF33",
              color: "#7C73E6",
              textTransform: "uppercase",
              fontWeight: "700",
              paddingVertical: 10,
              paddingHorizontal: 20,
              borderRadius: 100,
            }}
          >
            Premium Member
          </Text>
        </View>
        {/* setting */}
        <View
          style={{
            padding: 20,
            gap: 30,
            backgroundColor: "#fff",
            width: "100%",
            borderRadius: 20,
            shadowColor: "#000",
            shadowOffset: { width: 2, height: 2 },
            shadowOpacity: 0.7,
            shadowRadius: 6,
            elevation: 10,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              fontWeight: "700",
              color: "gray",
              textTransform: "uppercase",
            }}
          >
            Akun & Preferensi
          </Text>
          <TouchableOpacity
            onPress={() => router.push("/(profile)/edit")}
            style={{
              flexDirection: "row",
              gap: 10,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{ gap: 15, flexDirection: "row", alignItems: "center" }}
            >
              <View
                style={{
                  backgroundColor: "#6C9FFF33",
                  padding: 10,
                  borderRadius: 15,
                }}
              >
                <User size={24} color="#7C73E6" />
              </View>
              <Text
                style={{
                  fontWeight: "600",
                  textTransform: "capitalize",
                  fontSize: 16,
                }}
              >
                Edit profil
              </Text>
            </View>
            <ChevronRight size={24} color="gray" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push("/(profile)/security")}
            style={{
              flexDirection: "row",
              gap: 10,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{ gap: 15, flexDirection: "row", alignItems: "center" }}
            >
              <View
                style={{
                  backgroundColor: "#6C9FFF33",
                  padding: 10,
                  borderRadius: 15,
                }}
              >
                <ShieldCheck size={24} color="#7C73E6" />
              </View>
              <Text
                style={{
                  fontWeight: "600",
                  textTransform: "capitalize",
                  fontSize: 16,
                }}
              >
                keamanan
              </Text>
            </View>
            <ChevronRight size={24} color="gray" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push("/(profile)/notif")}
            style={{
              flexDirection: "row",
              gap: 10,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{ gap: 15, flexDirection: "row", alignItems: "center" }}
            >
              <View
                style={{
                  backgroundColor: "#6C9FFF33",
                  padding: 10,
                  borderRadius: 15,
                }}
              >
                <Bell size={24} color="#7C73E6" />
              </View>
              <Text
                style={{
                  fontWeight: "600",
                  textTransform: "capitalize",
                  fontSize: 16,
                }}
              >
                Notifikasi
              </Text>
            </View>
            <ChevronRight size={24} color="gray" />
          </TouchableOpacity>
        </View>
        <View
          style={{
            padding: 20,
            gap: 30,
            backgroundColor: "#fff",
            width: "100%",
            borderRadius: 20,
            shadowColor: "#000",
            shadowOffset: { width: 2, height: 2 },
            shadowOpacity: 0.7,
            shadowRadius: 6,
            elevation: 10,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              gap: 10,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{
                gap: 15,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  backgroundColor: "#6C9FFF33",
                  padding: 10,
                  borderRadius: 15,
                }}
              >
                {isDark ? (
                  <Moon size={24} color="#7C73E6" />
                ) : (
                  <Sun size={24} color="#7C73E6" />
                )}
              </View>
              <View style={{ gap: 5 }}>
                <Text
                  style={{
                    fontWeight: "600",
                    textTransform: "capitalize",
                    fontSize: 16,
                  }}
                >
                  Tema (Gelap/Terang)
                </Text>
                <Text
                  style={{
                    textTransform: "capitalize",
                    fontSize: 14,
                  }}
                >
                  Mode {isDark ? "gelap" : "terang"} Aktif
                </Text>
              </View>
            </View>
            <Switch
              trackColor={{ false: "#cbd5e1", true: "#7C73E6b3" }}
              thumbColor={isDark ? "#7C73E6" : "#f4f3f4"}
              ios_backgroundColor="#cbd5e1"
              onValueChange={() => setIsDark(!isDark)}
              value={isDark}
            />
          </View>
        </View>
        <View
          style={{
            gap: 20,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text
            style={{
              fontWeight: "800",
              color: "gray",
              fontSize: 20,
            }}
          >
            To Do List
          </Text>
          <Text
            style={{
              color: "gray",
              fontSize: 14,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Version 2.4.0 (2026)
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
