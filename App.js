/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";


import RegisterScreen from './src/signUp/Register';
import LoginScreen from './src/signUp/Login';
import HomeScreen from './src/signUp/screen/HomePage';

const Stack = createNativeStackNavigator()

function App() {

    const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  // Check if user is already logged in
  useEffect(() => {
    const checkUser = async () => {
      const user = await AsyncStorage.getItem("user");
      setLoggedIn(!!user);
      setLoading(false);
    };
    checkUser();
  }, []);


if(loading) return null

    return (
    <NavigationContainer>
        <Stack.Navigator screenOptions={{headerShown: false}}>
        {loggedIn ? (<Stack.Screen name= "Home" component={HomeScreen}/>)
         : <>
            <Stack.Screen name = "Register" component= {RegisterScreen}/>
        <Stack.Screen name="Login" component={LoginScreen}/>
        </>}
        </Stack.Navigator>
  
    </NavigationContainer>
    );
  
}



export default App;
