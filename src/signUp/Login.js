import { useState, useEffect } from "react";
import { View,Text, TextInput, TouchableOpacity,ImageBackground,SafeAreaView, Alert} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "../styles/LoginStyles";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passError, setPassError] = useState("");

  const [remember, setRemember] = useState(false);

  // Load Remembered Email on Mount
  useEffect(() => {
    const loadRemembered = async () => {
      const saved = await AsyncStorage.getItem("rememberEmail");
      if (saved) {
        setEmail(saved);
        setRemember(true);
      }
    };
    loadRemembered();
  }, []);

  const handleLogin = async () => {
    setEmailError("");
    setPassError("");

    const savedUser = await AsyncStorage.getItem("user");

    if (!savedUser) {
        Alert.alert("No user registered!");
      return;
    }

    const userObj = JSON.parse(savedUser);

    if (userObj.email !== email) {
      setEmailError("Incorrect Email");
      return;
    }

    if (userObj.password !== password) {
      setPassError("Incorrect Password");
      return;
    }

    // Remember Email
    if (remember) {
      await AsyncStorage.setItem("rememberEmail", email);
    } else {
      await AsyncStorage.removeItem("rememberEmail");
    }

    // Store logged-in user
    await AsyncStorage.setItem("user", JSON.stringify(userObj));

    navigation.navigate("Home");
  };

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.phoneFrame}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoShape} />
          <Text style={styles.logoText}>Cerope</Text>
        </View>

        {/* Card */}
        <View style={styles.cardWrapper}>
          <ImageBackground
            source={{
              uri: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900&q=80",
            }}
            resizeMode="cover"
            imageStyle={styles.cardBgImage}
            style={styles.card}  >
            <View style={styles.cardContent}>
              {/* Title */}
              <Text style={styles.cardTitle}>Welcome Back</Text>
              <Text style={styles.cardSubtitle}>
                Log in to continue your fashion experience.
              </Text>

              {/* Email */}
              {emailError ? (
                <Text style={styles.errorText}>{emailError}</Text>
              ) : null}

              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor="#9ca3af"
                value={email}
                onChangeText={setEmail}/>

              {/* Password */}
              {passError ? (
                <Text style={styles.errorText}>{passError}</Text>
              ) : null}

              <TextInput
                style={styles.input} placeholder="Password"
                placeholderTextColor="#9ca3af"
                secureTextEntry
                value={password} onChangeText={setPassword}/>

              {/* Remember Me */}
              <TouchableOpacity
                onPress={() => setRemember(!remember)}
                style={styles.checkboxRow}>
                <View
                  style={[
                    styles.checkboxBox,
                    remember && styles.checkboxBoxChecked,
                  ]}
                />
                <Text style={styles.checkboxLabel}>Remember Me</Text>
              </TouchableOpacity>

              {/* Login Button */}
              <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin}>
                <Text style={styles.primaryBtnText}>Login</Text>
              </TouchableOpacity>

              {/* Go to Register */}
              <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                <Text style={styles.footerText}>
                  Don’t have an account?{" "}
                  <Text style={styles.footerLink}>Register</Text>
                </Text>
              </TouchableOpacity>

              {/* Google button - UI only */}
              <TouchableOpacity style={styles.googleBtn}>
                <Text style={styles.googleBtnText}>Continue with Google</Text>
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </View>

        {/* Bottom Bar */}
        <View style={styles.homeBarWrapper}>
          <View style={styles.homeBar} />
        </View>
      </View>
    </SafeAreaView>
  );
}
