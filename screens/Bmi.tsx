import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ImageBackground,
  Alert,
  Dimensions,
  Image,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { abc, bcd } from "../assets";

const BmiScreen = ({ navigation }: any) => {

const bodyTypePlans = [
  {
    type: "Lean",
    description: "For individuals with fast metabolism aiming to gain muscle mass and strength.",
    workoutPlan: {
      Monday: [
        "Warm-up: 10 min jog or dynamic stretching",
        "Bench Press – 4x8",
        "Incline Dumbbell Press – 3x10",
        "Push-ups – 3x15",
        "Triceps dips – 3x12",
        "Cool down: stretching 5 min"
      ],
      Tuesday: [
        "Warm-up: Jump rope 5 min",
        "Squats – 4x10",
        "Deadlifts – 3x8",
        "Lunges – 3x12 each leg",
        "Leg Press – 3x10",
        "Cool down: foam rolling"
      ],
      Wednesday: [
        "Active rest day: light walk 20–30 min",
        "Optional yoga or mobility work"
      ],
      Thursday: [
        "Pull-ups – 4 sets max reps",
        "Barbell Rows – 3x10",
        "Lat Pulldown – 3x12",
        "Bicep Curls – 3x12",
        "Face Pulls – 3x15"
      ],
      Friday: [
        "Shoulder Press – 4x10",
        "Lateral Raises – 3x15",
        "Front Raises – 3x12",
        "Plank – 3x60 sec",
        "Hanging Leg Raises – 3x15"
      ],
      Saturday: [
        "Moderate cardio: 20–30 min jog/cycle",
        "Stretching and mobility drills"
      ],
      Sunday: ["Rest & recovery, meal prep for week"],
    },
    dietPlan: {
      Monday: [
        "Breakfast: Oats + banana + milk + peanut butter",
        "Snack: Protein shake + almonds",
        "Lunch: Chicken + brown rice + veggies",
        "Snack: Greek yogurt + honey",
        "Dinner: Fish + sweet potato + salad"
      ],
      Tuesday: [
        "Breakfast: 3 eggs + toast + avocado",
        "Snack: Smoothie (milk + oats + fruit)",
        "Lunch: Beef + pasta + olive oil",
        "Snack: Nuts + dates",
        "Dinner: Grilled chicken + quinoa"
      ],
      Wednesday: [
        "Balanced same as Monday but reduce portion by 10% (light day)"
      ],
      Thursday: [
        "High-protein focus day, same as Tuesday with extra shake"
      ],
      Friday: [
        "Breakfast: Pancakes + eggs + fruit",
        "Lunch: Chicken wraps + veggies",
        "Snack: Milkshake",
        "Dinner: Tuna + rice bowl"
      ],
      Saturday: [
        "Cheat meal allowed (controlled)",
        "Stay hydrated and add fruits"
      ],
      Sunday: [
        "Meal prep day, maintain 3 large + 2 small meals"
      ]
    }
  },
  {
    type: "Normal",
    description: "For individuals maintaining a healthy balance of strength and endurance.",
    workoutPlan: {
      Monday: [
        "Full body circuit (Squats, Push-ups, Lunges, Rows) – 3 rounds",
        "Brisk walk – 20 min"
      ],
      Tuesday: [
        "Cardio: 30 min cycling or jogging",
        "Stretching 10 min"
      ],
      Wednesday: [
        "Upper body: Bench Press, Shoulder Press, Biceps curls – 3x12",
        "Core: Planks + Sit-ups"
      ],
      Thursday: [
        "Yoga or Pilates 45 min",
        "Light walk 15–20 min"
      ],
      Friday: [
        "Lower body: Squats, Deadlifts, Calf raises – 4x10",
        "Cooldown stretch"
      ],
      Saturday: [
        "Outdoor activity (hike, swim, sport)",
        "Core work 10 min"
      ],
      Sunday: ["Rest & recovery"],
    },
    dietPlan: {
      Monday: [
        "Breakfast: Eggs + toast",
        "Lunch: Chicken + rice + veggies",
        "Dinner: Fish + quinoa"
      ],
      Tuesday: [
        "Breakfast: Smoothie + oats",
        "Lunch: Tuna sandwich + salad",
        "Dinner: Grilled chicken wrap"
      ],
      Wednesday: ["Repeat Monday meals"],
      Thursday: ["Light meal day (soups + fruits + yogurt)"],
      Friday: ["Same as Tuesday, reduce oil/fats"],
      Saturday: ["Free but balanced meals"],
      Sunday: ["Meal prep & hydration day"]
    }
  },
  {
    type: "Overweight",
    description: "For individuals focusing on fat loss through cardio and HIIT.",
    workoutPlan: {
      Monday: [
        "Warm-up: 5 min walk",
        "HIIT (Burpees, Jumping jacks, Mountain climbers, Squats) – 3 rounds of 30 sec each",
        "Stretching 5 min"
      ],
      Tuesday: [
        "Brisk walk – 45 min",
        "Bodyweight push-ups – 3x10",
        "Core: Planks 3x45 sec"
      ],
      Wednesday: [
        "HIIT + Resistance bands (20–25 min)",
        "Cycling – 20 min"
      ],
      Thursday: [
        "Rest or yoga 30 min"
      ],
      Friday: [
        "HIIT 30 min",
        "Incline treadmill walk 20 min"
      ],
      Saturday: [
        "Outdoor activity (walk/hike)",
        "Stretching + meditation"
      ],
      Sunday: ["Rest day"],
    },
    dietPlan: {
      Monday: [
        "Breakfast: Boiled eggs + black coffee",
        "Lunch: Grilled fish + veggies",
        "Snack: Green tea + almonds",
        "Dinner: Chicken + salad"
      ],
      Tuesday: [
        "Oatmeal + fruits",
        "Grilled chicken wrap",
        "Soup + salad dinner"
      ],
      Wednesday: [
        "Protein smoothie + nuts",
        "Veggie stir fry + brown rice",
        "Light dinner (boiled eggs + soup)"
      ],
      Thursday: ["Low-carb day: focus on vegetables + lean proteins"],
      Friday: ["Repeat Monday meals"],
      Saturday: ["Allow one cheat snack (small portion)"],
      Sunday: ["Fasting till noon + light salads evening"]
    }
  },
  {
    type: "Obese",
    description: "For individuals starting their fitness journey with focus on joint-safe fat loss.",
    workoutPlan: {
      Monday: [
        "Warm-up: slow walk 10 min",
        "Seated leg raises – 3x15",
        "Wall push-ups – 3x10",
        "Stretching – 10 min"
      ],
      Tuesday: [
        "Walking – 30 min",
        "Chair squats – 3x10",
        "Light yoga or breathing exercises"
      ],
      Wednesday: [
        "Cycling (stationary) – 20 min",
        "Arm curls (light weights) – 3x12",
        "Planks – 2x30 sec"
      ],
      Thursday: [
        "Rest day or slow walk 20 min"
      ],
      Friday: [
        "Low-impact cardio – 25 min",
        "Seated resistance band workout",
        "Stretching 10 min"
      ],
      Saturday: [
        "Yoga 30 min + meditation",
        "Outdoor walk 30 min"
      ],
      Sunday: ["Full rest day with gentle stretching"],
    },
    dietPlan: {
      Monday: [
        "Breakfast: Egg whites + oats",
        "Lunch: Vegetable soup + grilled chicken",
        "Dinner: Boiled lentils + veggies"
      ],
      Tuesday: [
        "Fruits + yogurt breakfast",
        "Lunch: Salad + fish",
        "Dinner: Chicken + greens"
      ],
      Wednesday: [
        "Same as Monday",
        "Snack: Green tea + almonds"
      ],
      Thursday: ["Liquid-based meals (soups + shakes + veggies)"],
      Friday: ["Light protein + salads day"],
      Saturday: ["Cheat snack allowed (small portion of fruit dessert)"],
      Sunday: ["Hydration + prep meals for week"]
    }
  }
];

  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [heightFeet, setHeightFeet] = useState("");
  const [heightInch, setHeightInch] = useState("");
  const [goalWeight, setGoalWeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [autoPlan, setAutoPlan] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("");
  const [lockedPlan, setLockedPlan] = useState(false);

  const bodyType = ["Lean", "Normal", "Overweight", "Obese"];

  const calculateBMI = () => {
    if (!weight || !heightFeet || !heightInch) return;
    const heightMeters =
      (parseInt(heightFeet) * 12 + parseInt(heightInch)) * 0.0254;
    const bmiValue = parseInt(weight) / (heightMeters * heightMeters);
    setBmi(Number(bmiValue.toFixed(2)));

    let plan = "";
    if (bmiValue < 18.5) plan = "Lean";
    else if (bmiValue < 25) plan = "Normal";
    else if (bmiValue < 30) plan = "Overweight";
    else plan = "Obese";
    setAutoPlan(plan);
    setSelectedPlan(plan);
  };

  const handleSelectPlan = (plan: string) => {
    if (lockedPlan) {
      Alert.alert("Locked", "You cannot change the plan after selection!");
      return;
    }
    if (plan !== autoPlan) {
      Alert.alert(
        "⚠️ Warning",
        "You are changing your suggested plan. Once confirmed, it can’t be changed.",
        [
          {
            text: "Cancel",
            style: "cancel",
            onPress: () => setSelectedPlan(autoPlan),
          },
          {
            text: "Confirm",
            onPress: () => {
              setSelectedPlan(plan);
              setLockedPlan(true);
            },
          },
        ]
      );
    } else {
      setSelectedPlan(plan);
      setLockedPlan(true);
    }
  };

  const handleProceed = async () => {
    if (!selectedPlan) {
      Alert.alert("Error", "Please calculate BMI and select a plan first!");
      return;
    }
      const selectedPlanData = bodyTypePlans.find((p) => p.type === selectedPlan);

    await AsyncStorage.setItem("bmiCompleted", "true");
    navigation.navigate("Home", { selectedPlan, bmi, selectedPlanData });
  };

  return (
    <ImageBackground source={abc} style={styles.mainImage}>
        <View style={styles.mainView}>
     
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <Text style={styles.title}>BMI Calculator</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Age</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter age"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Weight (kg)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter weight"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={weight}
            onChangeText={(val) => {
              setWeight(val);
              calculateBMI();
            }}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.card, { width: "45%" }]}>
            <Text style={styles.cardTitle}>Height (ft)</Text>
            <TextInput
              style={styles.input}
              placeholder="Feet"
              placeholderTextColor="#aaa"
              keyboardType="numeric"
              value={heightFeet}
              onChangeText={(val) => {
                setHeightFeet(val);
                calculateBMI();
              }}
            />
          </View>

          <View style={[styles.card, { width: "45%" }]}>
            <Text style={styles.cardTitle}>Height (inch)</Text>
            <TextInput
              style={styles.input}
              placeholder="Inches"
              placeholderTextColor="#aaa"
              keyboardType="numeric"
              value={heightInch}
              onChangeText={(val) => {
                setHeightInch(val);
                calculateBMI();
              }}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Goal Weight (kg)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter goal weight"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={goalWeight}
            onChangeText={setGoalWeight}
          />
        </View>

        {bmi && (
          <Text style={styles.resultText}>Your BMI: {bmi.toFixed(1)}</Text>
        )}

        <View style={styles.dropdownButton}>
          <Picker
            selectedValue={selectedPlan}
            dropdownIconColor="#2491ea"
            style={styles.picker}
            onValueChange={(value) => handleSelectPlan(value)}
          >
            <Picker.Item label="Select Plan" value="" 
            style={styles.selectText}
            />
            {bodyType.map((p) => (
              <Picker.Item key={p} label={p} value={p} />
            ))}
          </Picker>
        </View>

        <TouchableOpacity
          style={[styles.proceedButton, !selectedPlan && { opacity: 0.5 }]}
          onPress={handleProceed}
          disabled={!selectedPlan}
        >
          <Text style={styles.proceedText}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>
      </View>
    </ImageBackground>
  );
};

export default BmiScreen;

const styles = StyleSheet.create({
  mainImage: {
    flex: 1,
    justifyContent:'center',
    alignItems:'center'
  },
  mainView:{
    borderRadius: 20,
    // borderWidth: 
    // borderColor: 
    backgroundColor:'#555555'+70,
    width:'95%',
    height:Dimensions.get('screen').height*0.9
  },

  selectText:{
    alignSelf: 'center',
  },
  container: {
    paddingVertical: 60,
    alignItems: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 30,
    marginTop: '20%',
    textShadowColor: "#2491ea",
    textShadowRadius: 15,
  },
  card: {
    // backgroundColor: "#686666ff",
    backgroundColor: "rgba(2, 2, 2, 0.1)",
    width: "85%",
    borderRadius: 20,
    padding: 15,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#fff",
  },
  cardTitle: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 5,
    fontWeight: "bold",
  },
  input: {
    color: "#fff",
    borderBottomWidth: 1,
    borderColor: "#fff",
    paddingVertical: 6,
    fontSize: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "85%",
  },
  resultText: {
    color: "#fff",
    fontSize: 18,
    marginTop: 20,
  },
  dropdownButton: {
    backgroundColor: "#fff",
    borderRadius: 25,
    width: "85%",
    marginTop: 30,
    borderWidth: 1,
    borderColor: "#2491ea",
    overflow: "hidden",
    justifyContent: 'center',

  },
  picker: {
    width: "100%",
    color: "#2491ea",
    justifyContent: 'center',
  },
  proceedButton: {
    backgroundColor: "#2491ea",
    borderRadius: 25,
    width: "85%",
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 25,
  },
  proceedText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
