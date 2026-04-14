import { useRouter } from "expo-router";
import {
  ArrowLeft,
  BellRing,
  ChevronRight,
  Fingerprint,
  History,
  KeyRound,
  Laptop,
  ShieldCheck,
  Smartphone,
  Tablet,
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

export default function Security() {
  const router = useRouter();
  const [is2FA, setIs2FA] = useState(true);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f8f9fa" }}>
      {/* NAVBAR */}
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
          <Text style={{ fontSize: 18, fontWeight: "900" }}>To Do List</Text>
          <View
            style={{
              width: 30,
              height: 30,
              borderRadius: 15,
              overflow: "hidden",
              borderWidth: 1,
              borderColor: "#eee",
            }}
          >
            <Image
              source={require("@/assets/images/bajakanEnjoyer.png")}
              style={{ width: "100%", height: "100%" }}
            />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* HEADER TEXT */}
        <View style={{ marginBottom: 25 }}>
          <Text style={{ fontSize: 32, fontWeight: "bold", color: "#1a1a1a" }}>
            Pusat{"\n"}Keamanan
          </Text>
          <Text style={{ color: "gray", marginTop: 10, lineHeight: 20 }}>
            Lindungi catatan dan ide kreatif Anda dengan proteksi keamanan
            tingkat lanjut.
          </Text>
        </View>

        {/* CARD: UBAH KATA SANDI */}
        <View
          style={{
            backgroundColor: "#fff",
            padding: 20,
            borderRadius: 20,
            marginBottom: 15,
            borderWidth: 1,
            borderColor: "#eee",
          }}
        >
          <View
            style={{
              backgroundColor: "#f0eeff",
              width: 40,
              height: 40,
              borderRadius: 12,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 15,
            }}
          >
            <KeyRound size={22} color="#7C73E6" />
          </View>
          <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 5 }}>
            Ubah Kata Sandi
          </Text>
          <Text style={{ color: "gray", fontSize: 12, marginBottom: 15 }}>
            Terakhir diperbarui 2 bulan yang lalu. Gunakan kombinasi simbol dan
            angka untuk keamanan maksimal.
          </Text>
          <TouchableOpacity
            style={{ flexDirection: "row", alignItems: "center" }}
          >
            <Text
              style={{ color: "#7C73E6", fontWeight: "bold", fontSize: 14 }}
            >
              Perbarui Sekarang{" "}
            </Text>
            <ChevronRight size={14} color="#7C73E6" />
          </TouchableOpacity>
        </View>

        {/* CARD: 2FA */}
        <View
          style={{
            backgroundColor: "#fff",
            padding: 20,
            borderRadius: 20,
            marginBottom: 15,
            borderWidth: 1,
            borderColor: "#eee",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 15,
            }}
          >
            <View
              style={{
                backgroundColor: "#f0eeff",
                width: 40,
                height: 40,
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ShieldCheck size={22} color="#7C73E6" />
            </View>
            <Switch
              value={is2FA}
              onValueChange={setIs2FA}
              trackColor={{ false: "#cbd5e1", true: "#7C73E6b3" }}
              thumbColor={is2FA ? "#7C73E6" : "#f4f3f4"}
            />
          </View>
          <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 5 }}>
            Otentikasi Dua Faktor (2FA)
          </Text>
          <Text style={{ color: "gray", fontSize: 12, marginBottom: 15 }}>
            Tambahkan lapisan keamanan ekstra pada akun Anda untuk mencegah
            akses dari perangkat asing.
          </Text>
          <View
            style={{
              backgroundColor: "#f8f9fa",
              padding: 12,
              borderRadius: 10,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
            }}
          >
            <ShieldCheck size={16} color="#aaa" />
            <Text style={{ color: "#aaa", fontSize: 11, fontWeight: "bold" }}>
              AKTIF: GOOGLE AUTHENTICATOR
            </Text>
          </View>
        </View>

        {/* CARD: PERANGKAT TERHUBUNG */}
        <View
          style={{
            backgroundColor: "#fff",
            padding: 20,
            borderRadius: 20,
            marginBottom: 15,
            borderWidth: 1,
            borderColor: "#eee",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 15,
            }}
          >
            <View>
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                Perangkat Terhubung
              </Text>
              <Text style={{ color: "gray", fontSize: 12, width: 180 }}>
                Daftar perangkat yang memiliki akses ke akun SmartNote Anda.
              </Text>
            </View>
            <TouchableOpacity>
              <Text
                style={{
                  color: "red",
                  fontSize: 11,
                  fontWeight: "bold",
                  textAlign: "right",
                }}
              >
                Keluar{"\n"}Dari{"\n"}Semua{"\n"}Sesi
              </Text>
            </TouchableOpacity>
          </View>

          {/* Device List */}
          {[
            {
              name: 'MacBook Pro 14"',
              location: "Jakarta, Indonesia • Safari",
              icon: Laptop,
              status: "AKTIF",
            },
            {
              name: "iPhone 15 Pro",
              location: "Bandung, Indonesia • SmartNote App v2.4",
              icon: Smartphone,
            },
            {
              name: 'iPad Pro 12.9"',
              location: "Jakarta, Indonesia • SmartNote App v2.4",
              icon: Tablet,
            },
          ].map((device, i) => (
            <View
              key={i}
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 12,
                borderTopWidth: i === 0 ? 0 : 1,
                borderTopColor: "#f1f1f1",
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: "#f8f9fa",
                  borderRadius: 10,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 15,
                }}
              >
                <device.icon size={20} color="#555" />
              </View>
              <View style={{ flex: 1 }}>
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                >
                  <Text style={{ fontWeight: "bold", fontSize: 14 }}>
                    {device.name}
                  </Text>
                  {device.status && (
                    <View
                      style={{
                        backgroundColor: "#e0f2fe",
                        paddingHorizontal: 6,
                        paddingVertical: 2,
                        borderRadius: 4,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 9,
                          color: "#0369a1",
                          fontWeight: "bold",
                        }}
                      >
                        {device.status}
                      </Text>
                    </View>
                  )}
                </View>
                <Text style={{ fontSize: 11, color: "gray" }}>
                  {device.location}
                </Text>
              </View>
              <ChevronRight size={18} color="#ccc" />
            </View>
          ))}
        </View>

        {/* LIST MENU BAWAH */}
        <View style={{ gap: 10 }}>
          {[
            {
              title: "Log Aktivitas",
              sub: "Cek riwayat login dan aktivitas keamanan akun Anda.",
              icon: History,
            },
            {
              title: "Enkripsi Data",
              sub: "Catatan Anda dienkripsi end-to-end untuk privasi mutlak.",
              icon: Fingerprint,
            },
            {
              title: "Notifikasi Login",
              sub: "Beritahu saya melalui email jika ada perangkat baru mencoba login.",
              icon: BellRing,
            },
          ].map((item, i) => (
            <TouchableOpacity
              key={i}
              style={{
                backgroundColor: "#fff",
                padding: 15,
                borderRadius: 15,
                flexDirection: "row",
                alignItems: "center",
                gap: 15,
                borderWidth: 1,
                borderColor: "#eee",
              }}
            >
              <View
                style={{
                  backgroundColor: "#f8f9fa",
                  padding: 10,
                  borderRadius: 12,
                }}
              >
                <item.icon size={20} color="#555" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: "bold", fontSize: 15 }}>
                  {item.title}
                </Text>
                <Text style={{ fontSize: 11, color: "gray" }}>{item.sub}</Text>
                <Text
                  style={{
                    color: "#7C73E6",
                    fontSize: 11,
                    fontWeight: "bold",
                    marginTop: 4,
                  }}
                >
                  Lihat Detail
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* BOTTOM SECTION */}
        <View
          style={{ marginTop: 40, alignItems: "center", paddingBottom: 20 }}
        >
          <Text style={{ color: "gray", fontSize: 12 }}>Butuh bantuan?</Text>
          <Text
            style={{
              color: "gray",
              fontSize: 12,
              textAlign: "center",
              marginTop: 5,
            }}
          >
            Hubungi tim dukungan kami jika Anda menemukan aktivitas yang tidak
            sah.
          </Text>
          <View style={{ flexDirection: "row", gap: 15, marginTop: 20 }}>
            <TouchableOpacity
              style={{
                backgroundColor: "#e2e8f0",
                paddingHorizontal: 25,
                paddingVertical: 12,
                borderRadius: 15,
              }}
            >
              <Text style={{ fontWeight: "bold", color: "#475569" }}>
                Pusat Bantuan
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                backgroundColor: "#7C73E6",
                paddingHorizontal: 25,
                paddingVertical: 12,
                borderRadius: 15,
              }}
            >
              <Text style={{ fontWeight: "bold", color: "#fff" }}>
                Hubungi Support
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
