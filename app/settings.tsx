import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
    ChevronRight,
    Globe,
    Info,
    Layout,
    Lock,
    Palette,
    User,
    UserCircle,
} from "lucide-react-native";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Settings() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f8f9fa" }}>
      <ScrollView contentContainerStyle={{ padding: 25 }}>
        {/* HEADER SECTION */}
        <View style={{ marginBottom: 30 }}>
          <Text
            style={{
              fontSize: 10,
              fontWeight: "bold",
              color: "#7C73E6",
              letterSpacing: 1,
              marginBottom: 8,
            }}
          >
            PERSONALIZE WORKSPACE
          </Text>
          <Text style={{ fontSize: 36, fontWeight: "bold", color: "#1a1a1a" }}>
            Settings
          </Text>
          <Text
            style={{
              color: "gray",
              marginTop: 15,
              lineHeight: 22,
              fontSize: 14,
            }}
          >
            Refine your creative environment. Manage your identity, visual
            preferences, and localized experience within the digital atelier.
          </Text>
        </View>

        {/* SECTION: AKUN */}
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 25,
            padding: 20,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 10,
            elevation: 3,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <View
              style={{
                backgroundColor: "#f0eeff",
                padding: 8,
                borderRadius: 10,
              }}
            >
              <UserCircle size={20} color="#7C73E6" />
            </View>
            <View>
              <Text style={{ fontWeight: "bold", fontSize: 16 }}>Akun</Text>
              <Text style={{ fontSize: 12, color: "gray" }}>
                Manage your profile and subscription status.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => router.push("/(profile)/edit")}
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#f8f9fa",
              padding: 15,
              borderRadius: 15,
              marginBottom: 10,
            }}
          >
            <User size={18} color="#555" style={{ marginRight: 12 }} />
            <Text style={{ flex: 1, fontWeight: "600" }}>Informasi Profil</Text>
            <ChevronRight size={18} color="#ccc" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/(profile)/security")}
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#f8f9fa",
              padding: 15,
              borderRadius: 15,
            }}
          >
            <Lock size={18} color="#555" style={{ marginRight: 12 }} />
            <Text style={{ flex: 1, fontWeight: "600" }}>Keamanan</Text>
            <ChevronRight size={18} color="#ccc" />
          </TouchableOpacity>
        </View>

        {/* SECTION: TAMPILAN */}
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 25,
            padding: 20,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 10,
            elevation: 3,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
              marginBottom: 20,
            }}
          >
            <View
              style={{
                backgroundColor: "#f0eeff",
                padding: 8,
                borderRadius: 10,
              }}
            >
              <Palette size={20} color="#7C73E6" />
            </View>
            <View>
              <Text style={{ fontWeight: "bold", fontSize: 16 }}>Tampilan</Text>
              <Text style={{ fontSize: 12, color: "gray" }}>
                Customize themes and typography.
              </Text>
            </View>
          </View>

          <TouchableOpacity activeOpacity={0.8} style={{ marginBottom: 20 }}>
            <LinearGradient
              colors={["#7C73E6", "#a29ce3"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                paddingVertical: 12,
                borderRadius: 15,
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>
                Buka Galeri Tema
              </Text>
              <Layout size={16} color="white" />
            </LinearGradient>
          </TouchableOpacity>

          {/* IMAGE PREVIEW (Sesuai Request: make yg kyk notif) */}
          <View style={{ borderRadius: 20, overflow: "hidden", height: 120 }}>
            <Image
              source={require("@/assets/images/abstract.png")}
              style={{ width: "100%", height: "100%" }}
              resizeMode="cover"
            />
            <View
              style={{
                position: "absolute",
                bottom: 12,
                left: 15,
                backgroundColor: "rgba(255,255,255,0.8)",
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 8,
              }}
            >
              <Text
                style={{ fontSize: 10, fontWeight: "bold", color: "#7C73E6" }}
              >
                ACTIVE: AZURE LIGHT
              </Text>
            </View>
          </View>
        </View>

        {/* SECTION: BAHASA & TENTANG */}
        <View style={{ gap: 12 }}>
          <TouchableOpacity
            style={{
              backgroundColor: "#fff",
              padding: 20,
              borderRadius: 20,
              flexDirection: "row",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#eee",
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                backgroundColor: "#eef2ff",
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 15,
              }}
            >
              <Globe size={20} color="#7C73E6" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "bold" }}>Bahasa</Text>
              <Text style={{ fontSize: 12, color: "gray" }}>
                Indonesia (ID)
              </Text>
            </View>
            <Text
              style={{ color: "#7C73E6", fontWeight: "bold", fontSize: 12 }}
            >
              Ubah
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor: "#eef2ff",
              padding: 20,
              borderRadius: 20,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                backgroundColor: "#fff",
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 15,
              }}
            >
              <Info size={20} color="#7C73E6" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "bold" }}>Tentang Aplikasi</Text>
              <Text style={{ fontSize: 12, color: "gray" }}>
                v2.4.0 • Enterprise Edition
              </Text>
            </View>
            <ChevronRight size={18} color="#7C73E6" />
          </TouchableOpacity>
        </View>

        {/* FOOTER */}
        <View
          style={{ marginTop: 40, alignItems: "center", paddingBottom: 20 }}
        >
          <Text style={{ fontSize: 14, fontWeight: "900", color: "#ccc" }}>
            SmartNote
          </Text>
          <Text style={{ fontSize: 10, color: "#ccc", marginTop: 4 }}>
            DESIGNED FOR DIGITAL CRAFTSMEN
          </Text>
          <View style={{ flexDirection: "row", gap: 15, marginTop: 10 }}>
            <Text style={{ fontSize: 10, color: "#bbb" }}>Privacy</Text>
            <Text style={{ fontSize: 10, color: "#bbb" }}>Terms</Text>
            <Text style={{ fontSize: 10, color: "#bbb" }}>Support</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
