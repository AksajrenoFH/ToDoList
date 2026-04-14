import { Tabs } from "expo-router";
import { Archive, ListTodo, Timer, User } from "lucide-react-native";
import { View } from "react-native";

export default function Layout() {
  // Helper fungsi biar nggak copas style berkali-kali
  const TabIconWrapper = ({ children, focused }: any) => (
    <View
      style={
        focused
          ? {
              backgroundColor: "#EEEDFD", // Background kapsul ungu muda
              paddingHorizontal: 20,
              paddingVertical: 8,
              borderRadius: 16,
              alignItems: "center",
              justifyContent: "center",
            }
          : null
      }
    >
      {children}
    </View>
  );

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          height: 90,
          paddingBottom: 15, // Disesuaikan biar label nggak mepet bawah
          paddingTop: 10,
          borderTopWidth: 0,
          elevation: 0,
          backgroundColor: "#F8F9FB",
        },
        tabBarActiveTintColor: "#7C73E6",
        tabBarInactiveTintColor: "#8E8E93",
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "700",
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="task"
        options={{
          title: "TASKS",
          tabBarIcon: ({ color, focused }) => (
            <TabIconWrapper focused={focused}>
              <ListTodo size={24} color={color} />
            </TabIconWrapper>
          ),
        }}
      />
      <Tabs.Screen
        name="focus"
        options={{
          title: "FOCUS",
          tabBarIcon: ({ color, focused }) => (
            <TabIconWrapper focused={focused}>
              <Timer size={24} color={color} />
            </TabIconWrapper>
          ),
        }}
      />
      <Tabs.Screen
        name="archive"
        options={{
          title: "ARCHIVE",
          tabBarIcon: ({ color, focused }) => (
            <TabIconWrapper focused={focused}>
              <Archive size={24} color={color} />
            </TabIconWrapper>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "PROFILE",
          tabBarIcon: ({ color, focused }) => (
            <TabIconWrapper focused={focused}>
              <User size={24} color={color} />
            </TabIconWrapper>
          ),
        }}
      />
    </Tabs>
  );
}
