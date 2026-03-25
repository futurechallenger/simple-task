import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

import { Colors } from "@/constants/theme";
import { useFontContext } from "@/contexts/FontContext";
import { useTaskContext } from "@/contexts/TaskContext";

export default function DetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === "unspecified" ? "light" : colorScheme];
  const {
    getTaskById,
    updateTaskStatus,
    deleteTask: deleteTaskContext,
  } = useTaskContext();
  const { titleFontSize, descriptionFontSize } = useFontContext();

  const task = getTaskById(id);

  if (!task) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.text }]}>
            Task not found
          </Text>
        </View>
      </View>
    );
  }

  const toggleStatus = () => {
    const newStatus = task.status === "Done" ? "Not Done" : "Done";
    updateTaskStatus(id, newStatus);
  };

  const deleteTask = () => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deleteTaskContext(id);
          router.back();
        },
      },
    ]);
  };

  const statusColor = task.status === "Done" ? "#4CAF50" : "#FFA500";

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[styles.backButton, { color: "#007AFF" }]}>← Back</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={deleteTask}>
          <Text style={styles.deleteButton}>Delete</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        <View
          style={[styles.card, { backgroundColor: colors.backgroundElement }]}
        >
          <View style={styles.statusRow}>
            <View
              style={[styles.statusDot, { backgroundColor: statusColor }]}
            />
            <Text style={[styles.statusText, { color: statusColor }]}>
              {task.status}
            </Text>
          </View>

          <Text
            style={[
              styles.title,
              { color: colors.text, fontSize: titleFontSize },
            ]}
          >
            {task.title}
          </Text>

          {task.description ? (
            <>
              <Text style={[styles.descriptionLabel, { color: colors.text }]}>
                Description
              </Text>
              <Text
                style={[
                  styles.description,
                  { color: colors.text, fontSize: descriptionFontSize },
                ]}
              >
                {task.description}
              </Text>
            </>
          ) : (
            <Text
              style={[
                styles.noDescription,
                { color: colors.text, fontSize: descriptionFontSize },
              ]}
            >
              No description provided
            </Text>
          )}

          <TouchableOpacity
            style={[styles.toggleButton, { backgroundColor: statusColor }]}
            onPress={toggleStatus}
          >
            <Text style={styles.toggleButtonText}>
              {task.status === "Done" ? "Mark as Not Done" : "Mark as Done"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  backButton: {
    fontSize: 16,
    fontWeight: "600",
  },
  deleteButton: {
    fontSize: 16,
    color: "#ff4444",
    fontWeight: "600",
  },
  scrollView: {
    flex: 1,
  },
  card: {
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  statusDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
  },
  title: {
    fontWeight: "bold",
    marginBottom: 16,
  },
  descriptionLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    opacity: 0.7,
  },
  description: {
    lineHeight: 24,
    marginBottom: 24,
  },
  noDescription: {
    opacity: 0.5,
    marginBottom: 24,
    fontStyle: "italic",
  },
  toggleButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  toggleButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 18,
    fontWeight: "600",
  },
});
