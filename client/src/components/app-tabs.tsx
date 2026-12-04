import { NativeTabs } from "expo-router/native-tabs";
import { useState, useRef } from "react";
import { useColorScheme } from "react-native";
import { router } from "expo-router";

import { Colors } from "@/constants/theme";
import AddMenu from "./AddMenu";

export default function AppTabs() {
  const [menuVisible, setMenuVisible] = useState(false);

  const previousTab = useRef<"Home" | "Profile" | "Stats">("Home");

  const scheme = useColorScheme();
  const colors = Colors[scheme === "dark" ? "dark" : "light"];

  return (
    <>
      <NativeTabs
        backgroundColor={colors.background}
        indicatorColor={colors.backgroundElement}
        labelStyle={{ selected: { color: colors.text } }}
      >
        <NativeTabs.Trigger
          name="Home"
          listeners={{
            focus: () => {
              previousTab.current = "Home";
            },
          }}
        >
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            src={require("@/assets/images/tabIcons/home.png")}
            renderingMode="template"
          />
        </NativeTabs.Trigger>

        {/* this needs to be changed */}
        <NativeTabs.Trigger
            name="Chatbot"
            disabled
            listeners={{
              tabPress: () => {
                router.push('/Chatbot');
              },
            }}
          >
            <NativeTabs.Trigger.Label>Chatbot</NativeTabs.Trigger.Label>

            <NativeTabs.Trigger.Icon
              src={require("@/assets/images/tabIcons/profile.png")}
              renderingMode="template"
            />
          </NativeTabs.Trigger>

        <NativeTabs.Trigger
          name="Stats"
          listeners={{
            focus: () => {
              previousTab.current = "Stats";
            },
          }}
        >
          <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            src={require("@/assets/images/tabIcons/stats.png")}
            renderingMode="template"
          />
        </NativeTabs.Trigger>

        <NativeTabs.Trigger
          name="AddTask"
          disabled
          listeners={{
            tabPress: () => {
              setMenuVisible(true);
            },
          }}
        >
          <NativeTabs.Trigger.Label>Add Tasks</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            src={require("@/assets/images/tabIcons/addtask.png")}
            renderingMode="template"
          />
        </NativeTabs.Trigger>
      </NativeTabs>
      <AddMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />
    </>
  );
}
