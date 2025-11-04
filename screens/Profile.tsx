import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  ImageBackground,
} from "react-native";
import { abc } from "../assets";

const Profile = () => {
return(
     <ImageBackground source={abc} style={styles.safeArea}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.container}
          >
        <Text style={styles.title}>Profile</Text>
          </ScrollView>
          </ImageBackground>
)

}
export default Profile;
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000",
  },
   container: {
    paddingBottom: 80,
    alignItems: "center",
  },
title:{
    fontWeight: 'bold',
    fontSize: 32,
    color: "#fff",
    marginTop: '10%',
    alignSelf: 'center',
},
})
