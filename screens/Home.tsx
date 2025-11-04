import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
  Image,
} from "react-native";
import { abc, bcd } from "../assets";

const Home = ({ route, navigation}: any) => {
    
  const { selectedPlan, bmi, selectedPlanData } = route?.params;
  const [showWorkout, setShowWorkout] = useState(true);
  const [completedDays, setCompletedDays] = useState<{ [key: string]: boolean }>({});

  const currentPlan = showWorkout
    ? selectedPlanData?.workoutPlan
    : selectedPlanData?.dietPlan;

  const toggleComplete = (day: string) => {
    setCompletedDays((prev) => ({
      ...prev,
      [day]: !prev[day],
    }));
  };

  return (
    <ImageBackground source={abc} style={styles.safeArea}>
              
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, showWorkout && styles.activeButton]}
            onPress={() => setShowWorkout(true)}
          >
            <Text
              style={[
                styles.buttonText,
                showWorkout && styles.activeButtonText,
              ]}
            >
              WORKOUT
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, !showWorkout && styles.activeButton]}
            onPress={() => setShowWorkout(false)}
          >
            <Text
              style={[
                styles.buttonText,
                !showWorkout && styles.activeButtonText,
              ]}
            >
              DIET
            </Text>
          </TouchableOpacity>
        </View>

      

        {currentPlan &&
          Object.entries(currentPlan).map(([day, activities]) => (
            <View key={day} style={styles.dayCard}>
              <View style={styles.dayHeader}>
                <Text style={styles.dayTitle}>{day}</Text>
                <TouchableOpacity
                  onPress={() => toggleComplete(day)}
                  style={[
                    styles.checkCircle,
                    completedDays[day] && styles.checkedCircle,
                  ]}
                >
                  {completedDays[day] && <Text style={styles.checkMark}>✓</Text>}
                </TouchableOpacity>
              </View>

              {Array.isArray(activities)
  ? activities.map((item: string, i: number) => (
      <Text key={i} style={styles.activityText}>
        • {item}
      </Text>
    ))
  : typeof activities === "string" ? (
      <Text style={styles.activityText}>• {activities}</Text>
    ) : null}

            </View>
          ))}
      </ScrollView>
    </ImageBackground>
  );
};

export default Home;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000",
  },
backImage:{
    marginTop: 30,
    height: '30%',
    width: '30%',
    marginLeft:10,
  },
  container: {
    paddingBottom: 80,
    alignItems: "center",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    
  },
  button: {
    backgroundColor: "#fff",
    width: "49.5%",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#000",
  },
  buttonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "600",
  },
  activeButton: {
    backgroundColor: "#2491ea",
  },
  activeButtonText: {
    color: "#fff",
  },
  infoContainer: {
    marginTop: 20,
    alignItems: "center",
    width: "90%",
  },
  planText: {
    color: "#fff",
    fontSize: 20,
    marginVertical: 3,
  },
  descText: {
    color: "#ccc",
    fontSize: 14,
    marginTop: 10,
    textAlign: "center",
  },
  dayCard: {
    backgroundColor:'#555555'+120,
    width: "90%",
    borderRadius: 20,
    padding: 15,
    marginTop: 15,
    borderWidth: 3,
    borderColor: "#fff",
  },
  dayHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  dayTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  activityText: {
    color: "#ddd",
    fontSize: 18,
    lineHeight: 20,
    marginLeft: 10,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  checkedCircle: {
    backgroundColor: "#2491ea",
  },
  checkMark: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});
