import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputText, setInputText] = useState("");

  const addTask = () => {
    if (inputText.trim() === "") {
      Alert.alert("Empty Task", "Please enter a task description");
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      text: inputText.trim(),
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInputText("");
  };

  const toggleTaskComplete = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        onPress: () => setTasks(tasks.filter((task) => task.id !== id)),
        style: "destructive",
      },
    ]);
  };

  const renderTask = ({ item }: { item: Task }) => (
    <View style={styles.taskContainer}>
      <TouchableOpacity
        style={styles.taskContent}
        onPress={() => toggleTaskComplete(item.id)}
      >
        <View style={styles.checkbox}>
          {item.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text
          style={[styles.taskText, item.completed && styles.taskTextCompleted]}
        >
          {item.text}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteTask(item.id)}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Task Manager</Text>
        <Text style={styles.subtitle}>
          {tasks.length} tasks, {tasks.filter((t) => !t.completed).length}{" "}
          remaining
        </Text>
      </View>

      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={(item) => item.id}
        style={styles.taskList}
        contentContainerStyle={styles.taskListContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks yet. Add one below!</Text>
        }
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter a new task..."
          placeholderTextColor="black"
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

// Design tokens for consistent styling
const COLORS = {
  primary: "#4A90E2",
  primaryLight: "#e8f2ff",
  danger: "#ff4444",
  white: "#ffffff",
  background: "#f5f5f5",
  inputBackground: "#fafafa",
  text: "#333333",
  textMuted: "#999999",
  border: "#e0e0e0",
  shadow: "#000",
} as const;

const SPACING = {
  xs: 5,
  sm: 10,
  md: 15,
  lg: 20,
  xl: 25,
  xxl: 50,
  headerTop: 60,
} as const;

const TYPOGRAPHY = {
  title: { fontSize: 28, fontWeight: "bold" as const },
  subtitle: { fontSize: 14 },
  body: { fontSize: 16 },
  small: { fontSize: 12, fontWeight: "600" as const },
} as const;

const SHADOWS = {
  card: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  header: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
} as const;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: SPACING.headerTop,
    paddingBottom: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    ...SHADOWS.header,
  },
  title: {
    ...TYPOGRAPHY.title,
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    ...TYPOGRAPHY.subtitle,
    color: COLORS.primaryLight,
  },
  taskList: {
    flex: 1,
  },
  taskListContent: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },
  taskContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: SPACING.sm,
    marginVertical: SPACING.xs,
    padding: SPACING.md,
    ...SHADOWS.card,
  },
  taskContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: SPACING.xs,
    borderWidth: 2,
    borderColor: COLORS.primary,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  checkmark: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "bold",
  },
  taskText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
    flex: 1,
  },
  taskTextCompleted: {
    textDecorationLine: "line-through",
    color: COLORS.textMuted,
  },
  deleteButton: {
    backgroundColor: COLORS.danger,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: SPACING.xs,
    marginLeft: SPACING.sm,
  },
  deleteButtonText: {
    ...TYPOGRAPHY.small,
    color: COLORS.white,
  },
  inputContainer: {
    flexDirection: "row",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    fontSize: 16,
    marginRight: SPACING.sm,
    backgroundColor: COLORS.inputBackground,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    ...TYPOGRAPHY.body,
    fontWeight: "600",
    color: COLORS.white,
  },
  emptyText: {
    ...TYPOGRAPHY.body,
    textAlign: "center",
    color: COLORS.textMuted,
    marginTop: SPACING.xxl,
  },
});
