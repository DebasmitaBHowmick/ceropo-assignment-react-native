import { StyleSheet } from "react-native";

export default StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "flex-start",
  },

  phoneFrame: {
    width: "95%",
    maxWidth: 420,
    backgroundColor: "#fff",
    borderRadius: 30,
    overflow: "hidden",
    minHeight: "100%",
    elevation: 8,
  },

  /* HEADER */
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    justifyContent: "space-between",
    position: "relative",
  },

  menuIcon: {
    fontSize: 28,
  },

  searchBox: {
    flex: 1,
    backgroundColor: "#e5e7eb",
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginHorizontal: 10,
    borderRadius: 50,
  },

  searchPlaceholder: {
    fontSize: 11,
    color: "#666",
  },

  bellIcon: {
    fontSize: 20,
    marginRight: 10,
  },

  profileImg: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  dropdownMenu: {
    position: "absolute",
    top: 55,
    left: 10,
    backgroundColor: "#fff",
    paddingVertical: 8,
    borderRadius: 8,
    width: 100,
    elevation: 5,
  },

  dropdownBtn: {
    paddingVertical: 8,
    paddingHorizontal: 10,
  },

  dropdownText: {
    fontSize: 13,
  },

  /* CATEGORY BANNER */
  banner: {
    width: "100%",
    height: 110,
    borderRadius: 10,
    marginTop: 5,
  },

  /* TREND SECTION */
  trendSection: {
    marginTop: 15,
    alignItems: "center",
  },

  trendTag: {
    backgroundColor: "#b3c1ff",
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },

  trendTagText: {
    fontSize: 11,
    color: "#fff",
  },

  trendImage: {
    width: 150,
    height: 150,
    borderRadius: 12,
    marginTop: 10,
  },

  /* ANALYSIS CARDS */
  analysisRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginTop: 15,
  },

  analysisCardPink: {
    width: "48%",
    backgroundColor: "#fbcfe8",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  analysisCardPurple: {
    width: "48%",
    backgroundColor: "#e9d5ff",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  analysisTitle: {
    fontSize: 11,
    fontWeight: "600",
  },

  analysisImg: {
    width: 50,
    height: 50,
    marginTop: 8,
  },

  /* TABS */
  tabsSection: {
    paddingHorizontal: 16,
    marginTop: 20,
  },

  tabHeading: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
  },

  tabsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },

  tabText: {
    paddingBottom: 6,
    fontSize: 13,
    color: "#888",
  },

  activeTab: {
    color: "#000",
    borderBottomWidth: 2,
    borderColor: "#000",
    fontWeight: "600",
  },

  /* PRODUCT LIST */
  productList: {
    paddingHorizontal: 16,
    marginTop: 15,
  },

  productCard: {
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    padding: 10,
    marginBottom: 15,
    elevation: 2,
  },

  productImg: {
    width: "100%",
    height: 200,
    borderRadius: 10,
  },

  productPrice: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "600",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  star: {
    fontSize: 12,
  },

  ratingText: {
    marginLeft: 4,
    fontSize: 11,
  },

  reviewText: {
    marginLeft: 4,
    fontSize: 11,
    color: "#888",
  },

  /* BOTTOM NAV */
  bottomNav: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },

  bottomItem: {
    alignItems: "center",
  },

  bottomIcon: {
    fontSize: 20,
  },

  bottomLabel: {
    fontSize: 10,
    color: "#555",
  },
});
