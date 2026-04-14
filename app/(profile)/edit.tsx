import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
    ArrowLeft,
    Camera,
    CheckCircle2,
    Globe,
    Palette,
} from "lucide-react-native";
import React from "react";
import {
    Image,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditProfile() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f8f9fa" }}>
      {/* NAVBAR CUSTOM SESUAI REQUEST */}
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
          <Text style={{ fontSize: 22, fontWeight: "700" }}>Edit Profile</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View
            style={{
              width: 35,
              height: 35,
              borderRadius: 100,
              borderWidth: 1.5,
              borderColor: "#7C73E6",
              overflow: "hidden",
            }}
          >
            <Image
              source={require("@/assets/images/bajakanEnjoyer.png")}
              style={{ width: "100%", height: "100%" }}
            />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* AVATAR SECTION */}
        <View style={{ alignItems: "center", marginTop: 30 }}>
          <View style={{ position: "relative" }}>
            <View
              style={{
                width: 140,
                height: 140,
                borderRadius: 35,
                backgroundColor: "#ddd",
                overflow: "hidden",
                borderWidth: 4,
                borderColor: "#fff",
              }}
            >
              <Image
                source={require("@/assets/images/bajakanEnjoyer.png")}
                style={{ width: "100%", height: "100%" }}
              />
            </View>
            <TouchableOpacity
              style={{
                position: "absolute",
                bottom: -5,
                right: -5,
                backgroundColor: "#7C73E6",
                padding: 10,
                borderRadius: 100,
                borderWidth: 3,
                borderColor: "#f8f9fa",
              }}
            >
              <Camera size={20} color="white" />
            </TouchableOpacity>
          </View>
          <Text
            style={{
              marginTop: 15,
              fontWeight: "600",
              color: "#999",
              fontSize: 12,
              letterSpacing: 1,
            }}
          >
            MEMBER SINCE 2025
          </Text>
          <Text style={{ fontSize: 10, color: "#ccc", marginTop: 4 }}>
            Recommended: 1000 x 1000px
          </Text>
        </View>

        {/* FORM INPUTS */}
        <View style={{ paddingHorizontal: 25, marginTop: 30, gap: 20 }}>
          {/* FULL NAME */}
          <View>
            <Text
              style={{
                fontSize: 10,
                fontWeight: "bold",
                color: "#7C73E6",
                marginBottom: 8,
                letterSpacing: 1,
              }}
            >
              NAMA LENGKAP
            </Text>
            <TextInput
              defaultValue="SomeWan"
              style={{
                backgroundColor: "#fff",
                padding: 15,
                borderRadius: 12,
                fontSize: 16,
                fontWeight: "600",
                color: "#333",
                borderWidth: 1,
                borderColor: "#eee",
              }}
            />
          </View>

          {/* EMAIL ADDRESS */}
          <View>
            <Text
              style={{
                fontSize: 10,
                fontWeight: "bold",
                color: "#7C73E6",
                marginBottom: 8,
                letterSpacing: 1,
              }}
            >
              EMAIL ADDRESS
            </Text>
            <TextInput
              defaultValue="some.wan@smartnote.ai"
              style={{
                backgroundColor: "#fff",
                padding: 15,
                borderRadius: 12,
                fontSize: 16,
                fontWeight: "600",
                color: "#333",
                borderWidth: 1,
                borderColor: "#eee",
              }}
            />
          </View>

          {/* BIO */}
          <View>
            <Text
              style={{
                fontSize: 10,
                fontWeight: "bold",
                color: "#7C73E6",
                marginBottom: 8,
                letterSpacing: 1,
              }}
            >
              BIO
            </Text>
            <TextInput
              multiline
              numberOfLines={4}
              defaultValue="Digital Curator & SmartNote Enjoyer. Crafting notes that breathe life into ideas."
              style={{
                backgroundColor: "#f1f3f5",
                padding: 15,
                borderRadius: 12,
                fontSize: 14,
                color: "#555",
                textAlignVertical: "top",
                minHeight: 100,
              }}
            />
          </View>

          {/* SMALL CARDS (Location & Theme) */}
          <View style={{ flexDirection: "row", gap: 15 }}>
            <View
              style={{
                flex: 1,
                backgroundColor: "#fff",
                padding: 15,
                borderRadius: 15,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                borderWidth: 1,
                borderColor: "#eee",
              }}
            >
              <View>
                <Text
                  style={{ fontSize: 9, color: "#aaa", fontWeight: "bold" }}
                >
                  LOCATION
                </Text>
                <Text
                  style={{ fontSize: 13, fontWeight: "600", color: "#333" }}
                >
                  Indonesia
                </Text>
              </View>
              <Globe size={18} color="#aaa" />
            </View>

            <View
              style={{
                flex: 1,
                backgroundColor: "#fff",
                padding: 15,
                borderRadius: 15,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                borderWidth: 1,
                borderColor: "#eee",
              }}
            >
              <View>
                <Text
                  style={{ fontSize: 9, color: "#aaa", fontWeight: "bold" }}
                >
                  THEME
                </Text>
                <Text
                  style={{ fontSize: 13, fontWeight: "600", color: "#333" }}
                >
                  Azure Light
                </Text>
              </View>
              <Palette size={18} color="#aaa" />
            </View>
          </View>
        </View>

        {/* BOTTOM BUTTONS */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingHorizontal: 25,
            marginTop: 40,
            gap: 20,
          }}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={{ color: "#777", fontWeight: "600" }}>
              Discard Changes
            </Text>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.8}>
            <LinearGradient
              colors={["#7C73E6", "#6C9FFF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 25,
                paddingVertical: 14,
                borderRadius: 20,
                gap: 10,
                shadowColor: "#7C73E6",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 5,
              }}
            >
              <CheckCircle2 size={18} color="white" />
              <Text
                style={{ color: "white", fontWeight: "bold", fontSize: 15 }}
              >
                Save Changes
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
