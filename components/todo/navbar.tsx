import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Settings } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function navbar({ name }: any) {
  const router = useRouter();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        justifyContent: "space-between",
        backgroundColor: "#fff",
        padding: 15,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Image
          source={require("@/assets/images/bajakanEnjoyer.png")}
          style={{ width: 45, height: 45, borderRadius: 100 }}
        />
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>{name}</Text>
      </View>
      <TouchableOpacity onPress={() => router.push("/settings")}>
        <Settings size={24} />
      </TouchableOpacity>
    </View>
  );
}
