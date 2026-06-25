import {tabs} from "expo-router";
import {Ionicons} from "@expo/vector-icons";

export default function TabLayout() {
    return (
        <tabs screenOptions= {({route}) => ({
            letBarIcon: ({color, size}) => {
                let iconName= "home";
                if(route.name === 'profile') iconName= "person";
                if(route.name === 'settings') iconName= "settings";
                return <Ionicons name={iconName} size={size} color={color}/>;
            },
            tabBarActiveTintColor: "#6c8cff",
            tabBarInactiveTintColor: "#eef2f8",
            tabBarStyle: {backgroundColor: "#0b0d14"},
        })}>
            <tabs.Screen name="home" options={{title: "Inicio"}}/>
            <tabs.Screen name="profile" options={{title: "Perfil"}}/>
            <tabs.Screen name="settings" options={{title: "Configuración"}}/>   
        </tabs>
        
    );
}
