import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { Settings, SquarePen, Trash2 } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function index() {
  // state untuk simpan input dari user
  const [todo, setTodo] = useState("");
  // state untuk simpan data todo ke asyncstorage
  const [saveTodo, setSaveTodo] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const getTodo = async () => {
    try {
      const data = await AsyncStorage.getItem("todo");
      if (data !== null) {
        setSaveTodo(JSON.parse(data));
      }
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    getTodo();
  }, []);

  // function simpan data todo ke asyncstorage
  const saveData = async () => {
    if (todo === "") return;
    try {
      let newData;

      if (editIndex !== null) {
        newData = [...saveTodo];
        newData[editIndex] = todo;
      } else {
        newData = [...saveTodo, todo];
      }

      await AsyncStorage.setItem("todo", JSON.stringify(newData));

      setSaveTodo(newData);
    } catch (e) {
      console.log(e);
    }
  };

  const delData = async (delIndex: any) => {
    try {
      const newData = saveTodo.filter((item, index) => index !== delIndex);
      await AsyncStorage.setItem("todo", JSON.stringify(newData));
      setSaveTodo(newData);
    } catch (e) {
      console.log(e);
    }
  };

  const editData = async (index: any) => {
    // Ambil data yang akan diedit
    setTodo(saveTodo[index]);
    // Simpan index data yang akan diedit
    setEditIndex(index);
  };

  return (
    <SafeAreaView>
      <View
        style={{
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: "row",
          padding: 20,
        }}
      >
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          <Image
            source={require("@/assets/images/bajakanEnjoyer.png")}
            style={{ width: 50, height: 50, borderRadius: 100 }}
          />
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              marginLeft: 10,
            }}
          >
            Home
          </Text>
        </View>
        <Settings />
      </View>

      <View>
        <View
          style={{
            borderColor: "gray",
            borderWidth: 2,
            margin: 20,
            borderRadius: 10,
          }}
        >
          <TextInput
            value={todo}
            onChangeText={setTodo}
            placeholder="Add a new To Do..."
            style={{
              padding: 20,
              borderRadius: 10,
            }}
          />
        </View>
      </View>
      <TouchableOpacity
        onPress={saveData}
        style={{
          padding: 20,
          backgroundColor: "blue",
          margin: 20,
          borderRadius: 10,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>Simpan</Text>
      </TouchableOpacity>

      <ScrollView>
        {saveTodo.map((item, index) => (
          <View
            key={index}
            style={{
              gap: 25,
              marginHorizontal: 20,
              borderColor: "gray",
              borderWidth: 2,
              borderRadius: 10,
              padding: 10,
              marginBottom: 10,
            }}
          >
            <Text style={{ fontSize: 16 }}>- {item}</Text>
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                justifyContent: "space-around",
              }}
            >
              <TouchableOpacity
                onPress={() => delData(index)}
                style={{ flexDirection: "row", gap: 10 }}
              >
                <Trash2 size={20} color="red" />
                <Text style={{ color: "red", fontWeight: "800" }}>Hapus</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => editData(index)}
                style={{ flexDirection: "row", gap: 10 }}
              >
                <SquarePen size={20} color="blue" />
                <Text style={{ color: "blue", fontWeight: "800" }}>Edit</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
