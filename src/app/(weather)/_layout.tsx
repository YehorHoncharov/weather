import { Stack } from "expo-router";
import { Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function WeatherLayout() {
	return (
			<Stack
				screenOptions={{
					headerShown: false,
					statusBarStyle: Platform.OS === "android" ? "dark" : undefined,
				}}
			/>
	);
}