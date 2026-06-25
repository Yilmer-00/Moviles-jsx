import {Stack} from "expo-router";
import {StatusBar} from "expo-status-bar";
export default function RootLayout() {
    return (
        <>
            <StatusBar style="light" />
            <Stack screenoptions={{
                headerStyle:{backgroundColor:"#0b0d14"},
                headerTintColor:"#eef2f8",
                headerTitleStyle:{fontWeight:"bold"},

            }}>
                <Stack.Screen name="(tabs)" options={{headerShown:false}}/>
                <Stack.Screen name="(auth)" options={{headerShown:false}}/>
                <Stack.Screen name="modal" options={{presentation:"modal", title:"Modal"}}/>
                <Stack.Screen name="details/[id]" options={{title:"Details"}}/>
            </Stack>
        
        </>
    );
}
