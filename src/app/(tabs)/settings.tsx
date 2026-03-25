import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

import { Colors } from "@/constants/theme";
import { useFontContext } from "@/contexts/FontContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const colors = Colors[colorScheme === "unspecified" ? "light" : colorScheme];
  const {
    titleFontSize,
    descriptionFontSize,
    increaseTitleFont,
    decreaseTitleFont,
    increaseDescriptionFont,
    decreaseDescriptionFont,
  } = useFontContext();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
        { top: insets.top, bottom: insets.bottom },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Settings
        </Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View
          style={[
            styles.section,
            { backgroundColor: colors.backgroundElement },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Font Size Settings
          </Text>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                Title Font Size
              </Text>
              <Text style={[styles.settingValue, { color: colors.text }]}>
                {titleFontSize}px
              </Text>
            </View>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={[styles.sizeButton, { backgroundColor: "#f0f0f0" }]}
                onPress={decreaseTitleFont}
              >
                <Text style={styles.sizeButtonText}>-</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.sizeButton, { backgroundColor: "#007AFF" }]}
                onPress={increaseTitleFont}
              >
                <Text style={[styles.sizeButtonText, { color: "#fff" }]}>
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                Description Font Size
              </Text>
              <Text style={[styles.settingValue, { color: colors.text }]}>
                {descriptionFontSize}px
              </Text>
            </View>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={[styles.sizeButton, { backgroundColor: "#f0f0f0" }]}
                onPress={decreaseDescriptionFont}
              >
                <Text style={styles.sizeButtonText}>-</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.sizeButton, { backgroundColor: "#007AFF" }]}
                onPress={increaseDescriptionFont}
              >
                <Text style={[styles.sizeButtonText, { color: "#fff" }]}>
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View
          style={[
            styles.previewSection,
            { backgroundColor: colors.backgroundElement },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Preview
          </Text>
          <View style={styles.previewCard}>
            <Text
              style={[
                styles.previewTitle,
                { color: colors.text, fontSize: titleFontSize },
              ]}
            >
              Sample Task Title
            </Text>
            <Text
              style={[
                styles.previewDescription,
                { color: colors.text, fontSize: descriptionFontSize },
              ]}
            >
              This is a sample description text to demonstrate how the font size
              will appear in your tasks.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
  },
  scrollView: {
    flex: 1,
  },
  section: {
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 4,
  },
  settingValue: {
    fontSize: 14,
    opacity: 0.6,
  },
  buttonGroup: {
    flexDirection: "row",
    gap: 8,
  },
  sizeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  sizeButtonText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 16,
  },
  previewSection: {
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  previewCard: {
    padding: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
  },
  previewTitle: {
    fontWeight: "600",
    marginBottom: 8,
  },
  previewDescription: {
    lineHeight: 24,
    opacity: 0.8,
  },
});
