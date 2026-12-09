import { useCallback, useContext, useRef, useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useFocusEffect } from "expo-router";
import { WebView } from "react-native-webview";
import { UserContext } from "@/contexts/UserContext";
import { getCategoryTaskLogs, getLogHistory } from "@/services/taskLogService";
import Header from "@/components/Header";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "react-native-paper";

const GRAPH_URL = process.env.EXPO_PUBLIC_GRAPH_URL;
const graphPages = [
  "index.html",
  "month.html",
  "year.html",
  "mopfloor.html",
].map((page) => `${GRAPH_URL}/graphs/${page}`);

type CategoryLog = {
  task_id: number;
  category_name: string;
  logged_at: string;
  tasks_name: string;
};
type StatsData = {
  categoryLogs: CategoryLog[];
  history: unknown[];
  mopFloorLogs: unknown[];
  taskName: string;
  historyError: string;
};

export default function StatsPage() {
  const theme = useTheme().colors;
  const { user } = useContext(UserContext);
  const userId = user?.user_id;
  const webViewRef = useRef<WebView<{}>>(null);
  const [stats, setStats] = useState<StatsData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    webViewRef.current?.injectJavaScript(`
    if (typeof window.updateTheme === "function") {
      window.updateTheme(${JSON.stringify(theme)});
    }
    true;
  `);
  }, [theme]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      setStats(null);
      setError("");

      async function loadStats() {
        if (!userId) {
          setError("Please log in to view your statistics.");
          return;
        }
        try {
          const categoryLogs = await getCategoryTaskLogs(userId);
          if (!Array.isArray(categoryLogs)) {
            throw new Error("Expected a list of task logs from the API");
          }
          const taskCounts: Record<number, number> = {};

          categoryLogs.forEach((log) => {
            taskCounts[log.task_id] = (taskCounts[log.task_id] || 0) + 1;
          });

          const latestTask = [...categoryLogs].sort(
            (a, b) => taskCounts[b.task_id] - taskCounts[a.task_id],
          )[0];
          let history: unknown[] = [];
          let historyError = "";
          if (latestTask) {
            try {
              history = await getLogHistory(userId, latestTask.task_id);
              if (!Array.isArray(history))
                throw new Error("Invalid task history");
            } catch (err) {
              history = [];
              historyError =
                err instanceof Error
                  ? err.message
                  : "Failed to load task history";
              console.error("History error:", err);
            }
          }
          const mopFloorTask = categoryLogs.find(
            (log) =>
              log.tasks_name.trim().toLowerCase() === "mopping kitchen floor",
          );
          let mopFloorLogs: unknown[] = [];

          if (mopFloorTask) {
            try {
              mopFloorLogs = await getLogHistory(userId, mopFloorTask.task_id);
              if (!Array.isArray(mopFloorLogs))
                throw new Error("Invalid task history");
            } catch (err) {
              console.error("Mop Floor History error:", err);
            }
          }

          if (active) {
            console.log("Mop floor task:", mopFloorTask);
            console.log("Mop floor logs:", mopFloorLogs);
            setStats({
              categoryLogs,
              history,
              mopFloorLogs,
              taskName: latestTask?.tasks_name || "",
              historyError,
            });
          }
        } catch (err) {
          console.error("Stats error:", err);
          if (active)
            setError(
              err instanceof Error ? err.message : "Failed to load statistics",
            );
        }
      }

      loadStats();
      return () => {
        active = false;
      };
    }, [userId]),
  );

  if (error)
    return (
      <View style={styles.center}>
        <Text style={styles.status}>{error}</Text>
      </View>
    );
  if (!stats)
    return (
      <View style={styles.center}>
        <Text style={styles.status}>Loading statistics...</Text>
      </View>
    );

  return (
    <SafeAreaView style={[styles.container, { flex: 1, backgroundColor: theme.background }]}>
      <Header />
      <WebView
        ref={webViewRef}
        source={{ uri: graphPages[0] }}
        style={{ flex: 1 }}
        cacheEnabled={false}
        javaScriptEnabled
        domStorageEnabled
        startInLoadingState
        onShouldStartLoadWithRequest={(request) =>
          graphPages.includes(request.url)
        }
        onLoad={(event) => {
          if (!graphPages.includes(event.nativeEvent.url)) return;
          const payload = JSON.stringify(stats);
          const themePayload = JSON.stringify(theme);
          webViewRef.current?.injectJavaScript(`
                        if (typeof window.startCharts === "function") {
                            window.startCharts(${payload}, ${themePayload});
                        } else {
                            window.ReactNativeWebView.postMessage("chart.js not loaded: startCharts is missing");
                        }
                        true;
                    `);
        }}
        onMessage={(event) => console.log("Graphs:", event.nativeEvent.data)}
        onError={(event) => console.error("WebView error:", event.nativeEvent)}
        onHttpError={(event) =>
          console.error("Graph HTTP error:", event.nativeEvent)
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  status: { color: "#64748b", textAlign: "center" },
});
