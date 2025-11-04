import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { abc } from "../assets";

type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  BMI: undefined;
};

type SignupScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, "Signup">;

const Signup = () => {
  const navigation = useNavigation<SignupScreenNavigationProp>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

 const handleSignup = async () => {
  if (!email || !password || !confirmPassword) {
    Alert.alert("Error", "Please fill all fields.");
    return;
  }
  if (password !== confirmPassword) {
    Alert.alert("Error", "Passwords do not match!");
    return;
  }

  await AsyncStorage.setItem("bmiCompleted", "false");
  navigation.replace("BMI"); 
};


  return (
<ImageBackground
    source={abc}
    style={styles.safeArea}
    >      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <Text style={styles.title}>Create Account</Text>

            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#fff"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />

            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#fff"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              placeholderTextColor="#fff"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <TouchableOpacity style={styles.signupButton} onPress={handleSignup}>
              <Text style={styles.signupButtonText}>Sign Up</Text>
            </TouchableOpacity>

            <Text style={styles.orText}>────────  OR  ────────</Text>

            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.loginText}>Already have an account? Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      </ImageBackground>
  );
};

export default Signup;



const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingVertical: 50,
  },
  title: {
    alignSelf: "center",
    fontWeight: "bold",
    fontSize: 30,
    color: "#fff",
    marginBottom: 40,
    textShadowColor: "#2491eaff",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
    marginTop:"40%",
  },
  input: {
    width: "80%",
    alignSelf: "center",
    color: "#fff",
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#fff",
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: "transparent",
    shadowColor: "#2491eaff",
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  signupButton: {
    backgroundColor: "#fff",
    width: "80%",
    alignSelf: "center",
    paddingVertical: 12,
    borderRadius: 30,
    marginTop: 40,
    shadowColor: "#2491eaff",
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  signupButtonText: {
    color: "#2491eaff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 18,
  },
  orText: {
    color: "#fff",
    textAlign: "center",
    marginTop: 30,
    fontSize: 14,
  },
  loginText: {
    color: "#fff",
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    textDecorationLine: "underline",
    textDecorationColor: "#cd0707ff",
  },
});
