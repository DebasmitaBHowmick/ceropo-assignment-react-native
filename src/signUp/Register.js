import { useState } from "react";
import {View, Text, TextInput, TouchableOpacity, ImageBackground, SafeAreaView, Alert} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "../styles/RegisterStyles";

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const [agree, setAgree] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passError, setPassError] = useState("");
  const [confirmError, setConfirmError] = useState("");

  const handleRegister = async () => {
    setEmailError("");
    setPassError("");
    setConfirmError("");

    if (!email.includes("@")) {
      setEmailError("Invalid Email");
      return;
    }

    if (password.length < 6) {
      setPassError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPass) {
      setConfirmError("Passwords do not match");
      return;
    }

    if (!agree) {
        Alert.alert("Please accept the terms");
      return;
    }

    const newUser = { email, password };
    await AsyncStorage.setItem("user", JSON.stringify(newUser));

    navigation.navigate("Login");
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
            style={styles.card}>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Create Your Account</Text>
              <Text style={styles.cardSubtitle}>
                Your personalized fashion journey starts here.
              </Text>

              {/* Email */}
              {emailError ? (
                <Text style={styles.errorText}>{emailError}</Text>
              ) : null}

              <TextInput style={styles.input} placeholder="johndoe@example.com" placeholderTextColor="#9ca3af"
                value={email}
                onChangeText={setEmail}/>

              {/* Password */}
              {passError ? (
                <Text style={styles.errorText}>{passError}</Text>
              ) : null}

              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#9ca3af"
                secureTextEntry
                value={password}
                onChangeText={setPassword}/>

              {/* Confirm Password */}
              {confirmError ? (
                <Text style={styles.errorText}>{confirmError}</Text>
              ) : null}

              <TextInput
                style={styles.input}
                placeholder="Confirm Password"
                placeholderTextColor="#9ca3af"
                secureTextEntry
                value={confirmPass}
                onChangeText={setConfirmPass}
              />

              {/* Checkbox substitute */}
              <TouchableOpacity
                onPress={() => setAgree(!agree)}
                style={styles.checkboxRow}>
                <View
                  style={[
                    styles.checkboxBox,
                    agree && styles.checkboxBoxChecked,
                  ]}
                />
                <Text style={styles.checkboxLabel}>
                  I agree to Cerope’s Terms of Service & Privacy Policy.
                </Text>
              </TouchableOpacity>

              {/* Sign Up */}
              <TouchableOpacity style={styles.primaryBtn} onPress={handleRegister}>
                <Text style={styles.primaryBtnText}>Sign Up</Text>
              </TouchableOpacity>

              {/* Footer link */}
              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.footerText}>
                  Already have an account? <Text style={styles.footerLink}>Login</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </View>

        {/* Phone Bottom Bar */}
        <View style={styles.homeBarWrapper}>
          <View style={styles.homeBar} />
        </View>
      </View>
    </SafeAreaView>
  );
}
