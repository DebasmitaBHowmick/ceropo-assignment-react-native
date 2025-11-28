import { StyleSheet } from "react-native";

export default StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
  },

  phoneFrame: {
    width: "95%",
    maxWidth: 420,
    backgroundColor: "#fff",
    borderRadius: 30,
    overflow: "hidden",
    elevation: 8,
  },

  header: {
    height: 200,
    backgroundColor: "#a855f7",
    alignItems: "center",
    justifyContent: "center",
  },

  logoShape: {
    width: 80,
    height: 40,
    borderWidth: 3,
    borderColor: "#000",
    borderRadius: 40,
    borderBottomWidth: 0,
    marginBottom: 8,
  },

  logoText: {
    fontSize: 24,
    fontWeight: "600",
  },

  cardWrapper: {
    marginHorizontal: 16,
    marginTop: -40,
    marginBottom: 12,
    borderRadius: 24,
    overflow: "hidden",
    elevation: 6,
    backgroundColor: "#fff",
  },

  card: {
    flex: 1,
  },

  cardBgImage: {
    opacity: 0.15,
  },

  cardContent: {
    padding: 16,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: "600",
  },

  cardSubtitle: {
    fontSize: 12,
    color: "#6b7280",
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 12,
    marginVertical: 6,
    backgroundColor: "rgba(255,255,255,0.9)",
  },

  errorText: {
    fontSize: 11,
    color: "#ef4444",
    marginBottom: 4,
    marginTop: 2,
  },

  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 12,
  },

  checkboxBox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: "#4b5563",
    borderRadius: 3,
    marginRight: 8,
  },

  checkboxBoxChecked: {
    backgroundColor: "#000",
  },

  checkboxLabel: {
    fontSize: 11,
    color: "#374151",
  },

  primaryBtn: {
    backgroundColor: "#000",
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 12,
  },

  primaryBtnText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "500",
  },

  footerText: {
    textAlign: "center",
    fontSize: 11,
    color: "#6b7280",
  },

  footerLink: {
    color: "#2563eb",
    fontWeight: "600",
  },

  googleBtn: {
    backgroundColor: "#f3f4f6",
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 10,
  },

  googleBtnText: {
    color: "#111",
    fontSize: 12,
    fontWeight: "500",
  },

  homeBarWrapper: {
    alignItems: "center",
    paddingBottom: 10,
  },

  homeBar: {
    width: 90,
    height: 6,
    borderRadius: 999,
    backgroundColor: "#d1d5db",
  },
});
