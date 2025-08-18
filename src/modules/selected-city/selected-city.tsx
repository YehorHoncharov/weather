import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { styles } from "./selected-city.styles";

interface CityData {
  city: string;
  country: string;
}

interface Country {
  name: string;
  code: string;
}


let cachedCountries: Country[] = [];
let cachedCities: CityData[] = [];

export default function SelectCity() {
  const router = useRouter();
  const [countries, setCountries] = useState<Country[]>(cachedCountries);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [cities, setCities] = useState<CityData[]>(cachedCities);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [countryInput, setCountryInput] = useState("");
  const [cityInput, setCityInput] = useState("");
  const [filteredCountries, setFilteredCountries] = useState<Country[]>([]);
  const [filteredCities, setFilteredCities] = useState<CityData[]>([]);
  const [loading, setLoading] = useState<boolean>(!cachedCountries.length);
  const [error, setError] = useState<string | null>(null);
  const [showCountryList, setShowCountryList] = useState(false);
  const [showCityList, setShowCityList] = useState(false);
  const [weatherLoading, setWeatherLoading] = useState(false);


  useEffect(() => {
    if (cachedCountries.length > 0) {
      setFilteredCountries(cachedCountries);
      return;
    }

    async function fetchData(){
      setLoading(true);
      try {
        const response = await fetch(
          "https://countriesnow.space/api/v0.1/countries/population/cities"
        );
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        if (data.error) console.error(data.msg || "API error");

        const uniqueCountryNames: string[] = Array.from(
          new Set(data.data.map((item: CityData) => item.country))
        );
        const uniqueCountries: Country[] = uniqueCountryNames.map((name: string) => ({
          name,
          code: name,
        }));


        cachedCountries = uniqueCountries;
        cachedCities = data.data;


        setCountries(uniqueCountries);
        setFilteredCountries(uniqueCountries);
        setCities(data.data);
      } catch (err) {
        setError("Failed to fetch data. Using fallback data.");
        const fallbackData: CityData[] = [
          { city: "Durrës", country: "Albania" },
          { city: "Kyiv", country: "Ukraine" },
        ];
        cachedCities = fallbackData;
        cachedCountries = [
          { name: "Albania", code: "Albania" },
          { name: "Ukraine", code: "Ukraine" },
        ];
        setCities(fallbackData);
        setCountries(cachedCountries);
        setFilteredCountries(cachedCountries);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);


  useEffect(() => {
    if (countryInput) {
      const filtered = countries.filter((c) =>
        c.name.toLowerCase().includes(countryInput.toLowerCase())
      );
      setFilteredCountries(filtered);
    } else {
      setFilteredCountries(countries);
    }
  }, [countryInput, countries]);


  useEffect(() => {
    if (!selectedCountry) {
      setFilteredCities([]);
      return;
    }
    
    const filteredByCountry = cities.filter((c) => c.country === selectedCountry);
    if (cityInput) {
      const filtered = filteredByCountry.filter((c) =>
        c.city.toLowerCase().includes(cityInput.toLowerCase())
      );
      setFilteredCities(filtered);
    } else {
      setFilteredCities(filteredByCountry);
    }
  }, [selectedCountry, cities, cityInput]);

  const handleCountryChange = (text: string) => {
    setCountryInput(text);
    setShowCountryList(true);
    setSelectedCountry(null);
    setCityInput("");
    setSelectedCity(null);
  };

  const handleCityChange = (text: string) => {
    setCityInput(text);
    setShowCityList(true);
  };

  const selectCountry = (countryCode: string, countryName: string) => {
    setSelectedCountry(countryCode);
    setCountryInput(countryName);
    setShowCountryList(false);
    setCityInput("");
    setSelectedCity(null);
    setShowCityList(false);
  };

  const selectCity = (cityName: string) => {
    setSelectedCity(cityName);
    setCityInput(cityName);
    setShowCityList(false);
  };

  const clearCountry = () => {
    setSelectedCountry(null);
    setCountryInput("");
    setSelectedCity(null);
    setCityInput("");
    setFilteredCities([]);
    setShowCountryList(false);
    setShowCityList(false);
  };

  const clearCity = () => {
    setSelectedCity(null);
    setCityInput("");
    setShowCityList(true);
  };

  const handleCountryFocus = () => {
    setShowCountryList(true);
    setShowCityList(false);
  };

  const handleCityFocus = () => {
    if (selectedCountry) {
      setShowCityList(true);
      setShowCountryList(false);
    }
  };

  const fetchWeather = async () => {
    if (!selectedCity) {
      Alert.alert("Ошибка", "Пожалуйста, выберите город");
      return;
    }

    setWeatherLoading(true);
    try {
        const apiKey = "38db0847691071eee18106020261feff"
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${selectedCity}&appid=${apiKey}&units=metric&lang=ru`
      );

      if (!response.ok) {
        throw new Error("Не удалось получить данные о погоде");
      }

      const weatherData = await response.json();
      

      router.push({
        pathname: "/weather",
        params: {
          city: selectedCity,
          temp: Math.round(weatherData.main.temp),
          description: weatherData.weather[0].description,
          icon: weatherData.weather[0].icon,
        },
      });
    } catch (error) {
      Alert.alert("Ошибка", "Не удалось получить данные о погоде. Попробуйте позже.");
      console.error("Weather fetch error:", error);
    } finally {
      setWeatherLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>← Назад</Text>
      </TouchableOpacity>

      <Image source={require("../../shared/images/select-city.png")} style={styles.icon} />

      <Text style={styles.title}>Обрати своє місто</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Країна"
          value={countryInput}
          onChangeText={handleCountryChange}
          onFocus={handleCountryFocus}
          placeholderTextColor="#666"
        />
        {countryInput && (
          <TouchableOpacity onPress={clearCountry} style={styles.clearButton}>
            <Text style={styles.clearText}>×</Text>
          </TouchableOpacity>
        )}
      </View>


      {showCountryList && filteredCountries.length > 0 && !loading && (
        <FlatList
          data={filteredCountries}
          keyExtractor={(item) => item.code}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.countryItem}
              onPress={() => selectCountry(item.code, item.name)}
            >
              <Text style={styles.countryText}>{item.name}</Text>
            </TouchableOpacity>
          )}
          style={styles.countryList}
        />
      )}


      <View style={styles.inputContainer}>
        <TextInput
          style={[
            styles.input,
            !selectedCountry && { backgroundColor: "#E0E0E0", color: "#999" },
          ]}
          placeholder="Введіть назву міста"
          value={cityInput}
          onChangeText={handleCityChange}
          onFocus={handleCityFocus}
          placeholderTextColor="#666"
          editable={!!selectedCountry}
        />
        {cityInput && (
          <TouchableOpacity onPress={clearCity} style={styles.clearButton}>
            <Text style={styles.clearText}>×</Text>
          </TouchableOpacity>
        )}
      </View>


      {showCityList && selectedCountry && filteredCities.length > 0 && !loading && (
        <FlatList
          data={filteredCities}
          keyExtractor={(item) => item.city}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.cityItem}
              onPress={() => selectCity(item.city)}
            >
              <Text style={styles.cityText}>{item.city}</Text>
            </TouchableOpacity>
          )}
          style={styles.cityList}
        />
      )}


      <TouchableOpacity 
        style={[
          styles.weatherButton,
          (!selectedCity || weatherLoading) && styles.weatherButtonDisabled
        ]} 
        onPress={fetchWeather}
        disabled={!selectedCity || weatherLoading}
      >
        {weatherLoading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.weatherButtonText}>Отримати погоду</Text>
        )}
      </TouchableOpacity>


      {loading && <ActivityIndicator size="large" color="#0284c7" />}

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}
