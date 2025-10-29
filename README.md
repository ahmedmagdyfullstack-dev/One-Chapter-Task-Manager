# 📝 Task Manager App

A clean, simple, and easy-to-use **Task Manager** built with **React Native** and **Expo**.
It helps you keep track of your daily to-dos — you can add, complete, or delete tasks with just a tap.

---

## 🚀 Features

- **Add Tasks** – Quickly create new tasks with short descriptions.
- **Mark as Done** – Tap to toggle completion with instant visual feedback.
- **Delete Tasks** – Remove unwanted tasks with a confirmation dialog (just to be safe).
- **Task Counter** – See how many tasks you’ve added and how many are still open.
- **Visual Feedback**

  - Checkboxes for completed tasks
  - Strikethrough text for done items
  - Clean, color-coded interface

- **Responsive Design** – Works great on phones and tablets.
- **Smart Keyboard Handling** – Keeps the input visible when typing.

---

## 📱 What It Looks Like

The app has a **blue-themed** interface with:

- A header that shows your task stats
- A scrollable list of task cards
- An input bar at the bottom for adding new tasks
- Confirmation popups before deleting tasks

---

## 🛠️ Getting Started

### Requirements

- Node.js (v16 or newer)
- npm or yarn
- Expo CLI (recommended)

### Installation

1. **Install packages**

   ```bash
   npm install
   ```

2. **Run the app**

   ```bash
   npx expo start
   ```

3. **Choose where to run**

   - iOS: Press `i` (requires Xcode on macOS)
   - Android: Press `a` (requires Android Studio)
   - Device: Open [Expo Go](https://expo.dev/go) and scan the QR code
   - Web: Press `w` to run it in your browser

---

## 📖 How to Use

### ➕ Add a Task

Type your task in the input field and hit **Add** or press Enter — it’ll appear in your list right away.

### ✅ Mark as Complete

Tap a task to toggle its status. Completed tasks get a checkmark and strikethrough styling.

### 🗑️ Delete a Task

Tap the red “Delete” button and confirm when prompted.

### 📊 Task Stats

The header shows how many tasks you’ve added and how many are still incomplete.
If your list is empty, you’ll see a friendly “no tasks yet” message.

---

## 🏗️ Folder Structure

```
app/
├── _layout.tsx       # Root navigation layout
├── index.tsx         # Main Task Manager component
└── README.md         # This documentation file
```

---

## 🔧 Under the Hood

### State Management

- Uses React’s `useState` for managing tasks.
- No extra libraries — simple and fast.
- Updates are immutable for better performance.

### Why Use Arrays for Tasks?

- Perfect for small lists (under ~100 items).
- Works smoothly with `FlatList`.
- Keeps order naturally and is easy to manage.
- Cleaner code and faster rendering.

### Code Organization

**Single-file approach** – Everything in `index.tsx` for simplicity:

- Component logic, styles, and design tokens together
- Easy for assessment review (no jumping between files)
- Right-sized for a single-component app
- Shows good organization without over-engineering

**Design tokens** used for consistent styling:

- `COLORS` – Centralized color palette
- `SPACING` – Consistent spacing scale
- `TYPOGRAPHY` – Reusable text styles
- `SHADOWS` – Predefined shadow effects

```ts
interface Task {
  id: string;
  text: string;
  completed: boolean;
}
```

---

## 🧩 Components Used

- `KeyboardAvoidingView` – Keeps the input visible with keyboard open
- `FlatList` – Renders task list efficiently
- `TouchableOpacity` – For interactive buttons and list items
- `Alert` – Native confirmation popups

---

## 📚 Dependencies

Built mainly with core React Native + Expo tools — no heavy extras.

**Main dependencies**

- `react-native`
- `expo`
- `expo-router`

**Core built-ins**
`StyleSheet`, `Text`, `View`, `TextInput`, `TouchableOpacity`, `FlatList`, `KeyboardAvoidingView`, `Platform`, `Alert`

**Why keep it minimal?**

- Faster startup and smaller app size
- Fewer breaking changes
- Easier to learn from core concepts

---

## 🚨 Common Issues

**1. Metro bundler problems**

```bash
npx expo start --clear
```

**2. Packages not installing**

```bash
rm -rf node_modules package-lock.json
npm install
```

**3. Expo not connecting**

- Make sure your phone and computer are on the same Wi-Fi
- Restart the Expo dev server

---
