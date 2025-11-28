import { useState } from "react";
import {View,Text,Image,TouchableOpacity, ScrollView} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import products from './../../components/ProductList';
import styles from "./../../styles/HomeStyles"

export default function HomeScreen({ navigation }) {
  const [tab, setTab] = useState("individual");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogOut = async () => {
    await AsyncStorage.removeItem("user");
    navigation.navigate("Login");
  };

  return (
    <View style={styles.root}>
      <View style={styles.phoneFrame}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* HEADER */}
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)}>
              <Text style={styles.menuIcon}>☰</Text>
            </TouchableOpacity>

            {/* Search */}
            <View style={styles.searchBox}>
              <Text style={styles.searchPlaceholder}>Ask StyleFit</Text>
            </View>

            <Text style={styles.bellIcon}>🔔</Text>

            <Image
              source={{ uri: "https://i.pravatar.cc/50" }}
              style={styles.profileImg}
            />

            {menuOpen && (
              <View style={styles.dropdownMenu}>
                <TouchableOpacity
                  onPress={handleLogOut}
                  style={styles.dropdownBtn}
                >
                  <Text style={styles.dropdownText}>Logout</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* CATEGORY BANNER */}
          <Image
            source={{ uri: "https://i.imgur.com/u7KqYFv.png" }}
            style={styles.banner}
          />

          {/* TREND OF THE MONTH */}
          <View style={styles.trendSection}>
            <View style={styles.trendTag}>
              <Text style={styles.trendTagText}>Trend Of The Month</Text>
            </View>

            <Image
              source={{ uri: "https://i.imgur.com/qUDJwGY.jpeg" }}
              style={styles.trendImage}
            />
          </View>

          {/* ANALYSIS CARDS */}
          <View style={styles.analysisRow}>
            <View style={styles.analysisCardPink}>
              <Text style={styles.analysisTitle}>Body Shape Analysis</Text>
              <Image
                source={{ uri: "https://i.imgur.com/XFh4bUy.png" }}
                style={styles.analysisImg}
              />
            </View>

            <View style={styles.analysisCardPurple}>
              <Text style={styles.analysisTitle}>Skin Color Analysis</Text>
              <Image
                source={{ uri: "https://i.imgur.com/vF0sc8y.png" }}
                style={styles.analysisImg}
              />
            </View>
          </View>

          {/* TABS */}
          <View style={styles.tabsSection}>
            <Text style={styles.tabHeading}>Outfits For You By AI:</Text>

            <View style={styles.tabsRow}>
              <TouchableOpacity onPress={() => setTab("individual")}>
                <Text
                  style={[
                    styles.tabText,
                    tab === "individual" && styles.activeTab,
                  ]}
                >
                  Individual Pieces
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setTab("complete")}>
                <Text
                  style={[
                    styles.tabText,
                    tab === "complete" && styles.activeTab,
                  ]}
                >
                  Complete Outfits
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* PRODUCT LIST */}
          <View style={styles.productList}>
            {products.map((item) => (
              <View key={item.id} style={styles.productCard}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.productImg} />

                <Text style={styles.productPrice}>₹{item.price}</Text>

                <View style={styles.ratingRow}>
                  <Text style={styles.star}>⭐</Text>
                  <Text style={styles.ratingText}>{item.rating}</Text>
                  <Text style={styles.reviewText}>({item.reviews})</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* BOTTOM NAV */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.bottomItem}>
            <Text style={styles.bottomIcon}>🏠</Text>
            <Text style={styles.bottomLabel}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.bottomItem}>
            <Text style={styles.bottomIcon}>👗</Text>
            <Text style={styles.bottomLabel}>Fit</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.bottomItem}>
            <Text style={styles.bottomIcon}>❤️</Text>
            <Text style={styles.bottomLabel}>Fav</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.bottomItem}>
            <Text style={styles.bottomIcon}>⚙️</Text>
            <Text style={styles.bottomLabel}>Settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

