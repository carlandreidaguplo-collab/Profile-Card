import { View, Text, Image, ScrollView, StyleSheet, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Image source={require("./assets/profile.png")} style={styles.profileImage} />
        <Text style={styles.name}>Carl Andrei Daguplo</Text>
        <Text style={styles.course}>BSIT 3-2, Cavite State University</Text>
      </View>

      {/* Body */}
      <ScrollView style={styles.body}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bio}>
          I am a BSIT student who likes building websites and apps. I enjoy learning new tools,
          and I am practicing React Native for this laboratory. I also like working with databases
          and trying out small projects in my free time.
        </Text>

        <Text style={styles.sectionTitle}>Hobbies</Text>
        <Text style={styles.hobby}>• Coding</Text>
        <Text style={styles.hobby}>• Gaming</Text>
        <Text style={styles.hobby}>• Working out</Text>
        <Text style={styles.hobby}>• Building electronics projects</Text>
        <Text style={styles.hobby}>• Learning new technologies</Text>

        <Text style={styles.sectionTitle}>Online Image</Text>
        <Image
          source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          style={styles.onlineImage}
        />
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Laboratory 6: React Native</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2" },
  header: { backgroundColor: "#1e3a8a", alignItems: "center", padding: 20 },
  profileImage: { width: 120, height: 120, borderRadius: 60, marginBottom: 10 },
  name: { fontSize: 24, fontWeight: "bold", color: "#ffffff" },
  course: { fontSize: 16, color: "#dbeafe", marginTop: 4 },
  body: { flex: 1, padding: 16 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginTop: 16, marginBottom: 8, color: "#1e3a8a" },
  bio: { fontSize: 16, lineHeight: 24, color: "#333333" },
  hobby: { fontSize: 16, marginBottom: 4, color: "#333333" },
  onlineImage: { width: 100, height: 100, marginBottom: 20, alignSelf: "center" },
  footer: { backgroundColor: "#1e3a8a", padding: 14, alignItems: "center", justifyContent: "center" },
  footerText: { color: "#ffffff", fontSize: 14 },
}); 