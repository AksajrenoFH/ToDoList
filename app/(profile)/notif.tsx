import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  Calendar,
  CircleCheck,
  Cpu,
  FileText,
  MessageSquare,
  RefreshCw,
} from "lucide-react-native";
import React, { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NotifSettings() {
  const router = useRouter();

  // State untuk checklist UI
  const [notifCatatan, setNotifCatatan] = useState(true);
  const [pengingatHarian, setPengingatHarian] = useState(false);
  const [pembaruanApp, setPembaruanApp] = useState(true);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f8f9fa" }}>
      {/* NAVBAR - Konsisten dengan layout Profile/Security */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 20,
          backgroundColor: "#fff",
          borderBottomWidth: 1,
          borderBottomColor: "#eee",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 15 }}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color="#555" />
          </TouchableOpacity>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View
            style={{
              width: 35,
              height: 35,
              borderRadius: 100,
              overflow: "hidden",
              borderWidth: 1.5,
              borderColor: "#7C73E6",
            }}
          >
            <Image
              source={require("@/assets/images/bajakanEnjoyer.png")}
              style={{ width: "100%", height: "100%" }}
            />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 25 }}>
        {/* HEADER SECTION */}
        <View style={{ marginBottom: 30 }}>
          <Text
            style={{
              fontSize: 10,
              fontWeight: "bold",
              color: "#7C73E6",
              letterSpacing: 1,
              marginBottom: 10,
            }}
          >
            PREFERENCE CENTER
          </Text>
          <Text
            style={{
              fontSize: 36,
              fontWeight: "bold",
              color: "#1a1a1a",
              lineHeight: 42,
            }}
          >
            Stay aligned{"\n"}with your{"\n"}
            <Text style={{ color: "#7C73E6" }}>creative{"\n"}flow.</Text>
          </Text>
          <Text
            style={{
              color: "gray",
              marginTop: 20,
              lineHeight: 22,
              fontSize: 15,
            }}
          >
            Configure how SmartNote communicates with you. We believe in quiet
            productivity, so we've curated ini agar tidak mengganggu.
          </Text>
        </View>

        {/* NOTIFICATION CARDS CONTAINER */}
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 30,
            padding: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.05,
            shadowRadius: 20,
            elevation: 5,
          }}
        >
          {/* ITEM 1: NOTIFIKASI CATATAN */}
          <TouchableOpacity
            onPress={() => setNotifCatatan(!notifCatatan)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 25,
            }}
          >
            <View
              style={{
                width: 50,
                height: 50,
                backgroundColor: "#f0eeff",
                borderRadius: 15,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 15,
              }}
            >
              <FileText size={22} color="#7C73E6" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                Notifikasi Catatan
              </Text>
              <Text style={{ fontSize: 12, color: "gray", marginTop: 3 }}>
                Dapatkan pembaruan saat catatan dibagikan atau diedit oleh
                kolaborator Anda.
              </Text>
            </View>
            <View style={{ marginLeft: 10 }}>
              <CircleCheck
                size={24}
                fill={notifCatatan ? "#7C73E6" : "transparent"}
                color={notifCatatan ? "white" : "#eee"}
              />
            </View>
          </TouchableOpacity>

          {/* ITEM 2: PENGINGAT HARIAN */}
          <TouchableOpacity
            onPress={() => setPengingatHarian(!pengingatHarian)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 25,
            }}
          >
            <View
              style={{
                width: 50,
                height: 50,
                backgroundColor: "#f0eeff",
                borderRadius: 15,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 15,
              }}
            >
              <Calendar size={22} color="#7C73E6" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                Pengingat Harian
              </Text>
              <Text style={{ fontSize: 12, color: "gray", marginTop: 3 }}>
                Rangkuman pagi untuk membantu Anda fokus pada prioritas hari
                ini.
              </Text>
            </View>
            <View style={{ marginLeft: 10 }}>
              <CircleCheck
                size={24}
                fill={pengingatHarian ? "#7C73E6" : "transparent"}
                color={pengingatHarian ? "white" : "#eee"}
              />
            </View>
          </TouchableOpacity>

          {/* ITEM 3: PEMBARUAN APLIKASI */}
          <TouchableOpacity
            onPress={() => setPembaruanApp(!pembaruanApp)}
            style={{ flexDirection: "row", alignItems: "center" }}
          >
            <View
              style={{
                width: 50,
                height: 50,
                backgroundColor: "#f0eeff",
                borderRadius: 15,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 15,
              }}
            >
              <RefreshCw size={22} color="#7C73E6" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                Pembaruan Aplikasi
              </Text>
              <Text style={{ fontSize: 12, color: "gray", marginTop: 3 }}>
                Jadilah yang pertama mengetahui fitur baru dan peningkatan
                performa.
              </Text>
            </View>
            <View style={{ marginLeft: 10 }}>
              <CircleCheck
                size={24}
                fill={pembaruanApp ? "#7C73E6" : "transparent"}
                color={pembaruanApp ? "white" : "#eee"}
              />
            </View>
          </TouchableOpacity>
        </View>

        {/* SYNC INFO & SAVE BUTTON */}
        <View style={{ marginTop: 30, alignItems: "center" }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              marginBottom: 20,
            }}
          >
            <Cpu size={12} color="#ccc" />
            <Text style={{ fontSize: 11, color: "#ccc", fontStyle: "italic" }}>
              All settings are synced across your devices instantly.
            </Text>
          </View>

          <TouchableOpacity activeOpacity={0.8}>
            <LinearGradient
              colors={["#7C73E6", "#a29ce3"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                paddingHorizontal: 40,
                paddingVertical: 15,
                borderRadius: 25,
                shadowColor: "#7C73E6",
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.3,
                shadowRadius: 15,
                elevation: 8,
              }}
            >
              <Text
                style={{ color: "white", fontWeight: "bold", fontSize: 16 }}
              >
                Save Changes
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* BOTTOM IMAGE CARD */}
        <View
          style={{
            marginTop: 50,
            borderRadius: 25,
            overflow: "hidden",
            backgroundColor: "#fff",
            position: "relative",
          }}
        >
          <Image
            source={require("@/assets/images/notifImage.png")}
            style={{ width: "100%", height: 180, opacity: 0.9 }}
            resizeMode="cover"
          />
          <View style={{ position: "absolute", bottom: 20, left: 20 }}>
            <Text style={{ color: "#333", fontWeight: "bold", fontSize: 18 }}>
              Focus is a choice.
            </Text>
          </View>

          {/* Floating Chat Button */}
          <TouchableOpacity
            style={{
              position: "absolute",
              bottom: 15,
              right: 15,
              backgroundColor: "#7C73E6",
              width: 50,
              height: 50,
              borderRadius: 15,
              alignItems: "center",
              justifyContent: "center",
              shadowColor: "#000",
              shadowOpacity: 0.3,
              shadowRadius: 10,
              elevation: 10,
            }}
          >
            <MessageSquare size={24} color="white" fill="white" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
