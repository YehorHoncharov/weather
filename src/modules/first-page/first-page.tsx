import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./first-page.styles";
import { useRouter } from "expo-router";

export function WelcomePage() {
  const router = useRouter();

  function onPress() {
    router.navigate("/select-city");
  }

  return (
    <View style={styles.main}>
      <View style={styles.container}>
        <View style={styles.icon}>
          <Image
            source={require("../../shared/images/welcome-page.png")}
            style={styles.iconImage}
          />
        </View>
        <View style={styles.content}>
          <View style={{ gap: 10 }}>
            <Text style={{ fontWeight: "700", fontSize: 24, color: "#0D133F" }}>
              Вітаємо у додатку!
            </Text>
            <View>
              <Text
                style={{
                  fontWeight: "400",
                  fontSize: 16,
                  color: "#0D133F",
                  textAlign: "center",
                  opacity: 0.6,
                }}
              >
                Актуальна погода
              </Text>
              <Text
                style={{
                  fontWeight: "400",
                  fontSize: 16,
                  color: "#0D133F",
                  opacity: 0.6,
                  textAlign: "center",
                  flexWrap: "wrap",
                }}
              >
                у будь-якому місті світу
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.button} onPress={onPress}>
            <Text style={styles.buttonText}>Обрати місто</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
