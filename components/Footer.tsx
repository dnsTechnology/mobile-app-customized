import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <View style={styles.linksRow}>
        <TouchableOpacity>
          <Text style={styles.link}>Privacy Policy</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.link}>Terms</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.link}>Support</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.copyText}>© 2025 MyShop. All rights reserved.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: "#f8fafc",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingVertical: 12,
    alignItems: "center",
  },
  linksRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 6,
  },
  link: {
    color: "#64748b",
    fontSize: 14,
    fontWeight: "500",
  },
  copyText: {
    fontSize: 12,
    color: "#94a3b8",
  },
});
