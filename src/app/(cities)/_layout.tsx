import { Stack } from "expo-router";
import { Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CityLayout() {
	return (
		<SafeAreaView
			style={{ flex: 1, backgroundColor: "#B0C4DE"}}

		>
			<Stack
				screenOptions={{
					headerShown: false,
					statusBarStyle: Platform.OS === "android" ? "dark" : undefined,
				}}
			/>
		</SafeAreaView>
	);
}