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
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { abc } from "../assets";

type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  BMI: undefined;
};

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, "Login">;

const Login = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert("Error", "Please enter both email and password.");
    return;
  }


  const bmiCompleted = await AsyncStorage.getItem("bmiCompleted");
  if (bmiCompleted !== "true") {
    navigation.replace("BMI"); 
  } else {
    console.log("BMI already completed");
  }
};


  return (
    <ImageBackground
    source={abc}
    style={styles.safeArea}
    >
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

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

            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>

            <Text style={styles.orText}>────────  OR  ────────</Text>

            <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
              <Text style={styles.signupText}>Don’t have an account? Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      </ImageBackground>
  );
};

export default Login;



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
    marginTop: "40%",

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
  loginButton: {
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
  loginButtonText: {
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
  signupText: {
    color: "#fff",
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    textDecorationLine: "underline",
    textDecorationStyle:"solid",
    textDecorationColor: '#fff'
    
  },
});
