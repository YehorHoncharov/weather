import { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, ScrollView, ImageBackground, TouchableOpacity, Image } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { styles } from './weather-page.styles';
import { router } from 'expo-router';

interface WeatherData {
  current: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
    wind_speed: number;
    weather: Weather[];
  };
  daily: Daily[];
}

interface Daily {
  dt: number;
  temp: {
    min: number;
    max: number;
  };
}

interface Weather {
  main: string;
  description: string;
}

interface FormattedHour {
  time: string;
  temp: number;
}

export default function WeatherScreen() {
  const route = useRoute();
  const { city } = route.params as { city: string };

  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [hourlyForecast, setHourlyForecast] = useState<FormattedHour[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function onBack() {
    router.back();
  }

  async function fetchWeatherData() {
    try {
      setLoading(true);
      setError('');

      const apiKey = "38db0847691071eee18106020261feff";

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=uk`
      );

      if (!response.ok) {
        throw new Error('Не вдалося отримати дані про погоду');
      }

      const data = await response.json();

      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=uk&cnt=40`
      );

      const forecastData = await forecastResponse.json();

      const processedData: WeatherData = {
        current: {
          temp: data.main.temp,
          feels_like: data.main.feels_like,
          humidity: data.main.humidity,
          pressure: data.main.pressure,
          wind_speed: data.wind.speed,
          weather: data.weather,
        },
        daily: generateDailyForecast(forecastData.list),
      };

      const now = new Date();
      const endOfDay = new Date(now);
      endOfDay.setHours(23, 59, 59);

      const hourly: FormattedHour[] = forecastData.list
        .filter((item: any) => {
          const t = new Date(item.dt * 1000);
          return t >= now && t <= endOfDay;
        })
        .map((item: any) => ({
          time: new Date(item.dt * 1000).toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" }),
          temp: Math.round(item.main.temp),
        }));

      setWeatherData(processedData);
      setHourlyForecast(hourly);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Невідома помилка');
    } finally {
      setLoading(false);
    }
  };

  const generateDailyForecast = (forecastList: any[]) => {
    interface ForecastItem {
      dt: number;
      main: {
      temp_min: number;
      temp_max: number;
      };
    }

    interface DailyForecast {
      dt: number;
      temp: {
      min: number;
      max: number;
      };
    }

    const dailyForecast: DailyForecast[] = [];
    const days = new Set();

    forecastList.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const day = date.getDate();

      if (!days.has(day)) {
        days.add(day);
        dailyForecast.push({
          dt: item.dt,
          temp: {
            min: Math.round(item.main.temp_min),
            max: Math.round(item.main.temp_max),
          },
        });
      }
    });

    return dailyForecast.slice(0, 10);
  };

  const formatDayName = (timestamp: number, index: number) => {
    if (index === 0) return 'Сьогодні';
    const days = ['Сб', 'Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт'];
    const day = new Date(timestamp * 1000).getDay();
    return days[day];
  };

  useEffect(() => {
    fetchWeatherData();
  }, [city]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error || !weatherData) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{error || 'Дані про погоду недоступні'}</Text>
      </View>
    );
  }

  return (
    <ImageBackground source={require("../../shared/images/bgc.png")} style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <TouchableOpacity onPress={onBack} style={{ marginBottom: 1 }}>
          <Text>← Обрати інше місто</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)', padding: 16, borderRadius: 10, marginBottom: 50 }}>
          <View style={styles.header}>
            <Text style={styles.cityName}>{city}</Text>
            <Text style={styles.currentTemp}>{Math.round(weatherData.current.temp)}°</Text>
            <Text style={styles.weatherCondition}>
              {weatherData.current.weather[0]?.description}
            </Text>
          </View>

          <View style={styles.detailsContainer}>
            <View style={styles.detailRow}>
              <Text style={styles.detailText}>Відчувається як: {Math.round(weatherData.current.feels_like)}°</Text>
              <Text style={styles.detailText}>Тиск: {weatherData.current.pressure} гПа</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailText}>Вологість: {weatherData.current.humidity}%</Text>
              <Text style={styles.detailText}>Вітер: {weatherData.current.wind_speed} м/с</Text>
            </View>
          </View>
        </View>

        <View style={{ backgroundColor: 'rgba(0,0,0,0.2)', padding: 16, borderRadius: 10, marginBottom: 50 , height: 190}}>
          <Text style={styles.sectionTitle}>
            {(weatherData.current.weather[0]?.description.charAt(0).toUpperCase() + weatherData.current.weather[0]?.description.slice(1) || 'Погода') + ' до кінця дня'}
          </Text>

          <View style={styles.divider2} />

          <View style={styles.hourlyContainer}>
            <View style={styles.hourlyHeader}>
              <View style={styles.currentWeather}>
                {/* <Text style={styles.hourHeader}>Зараз</Text>
                <View style={styles.currentTempCircle}>
                  <Text style={styles.currentTemp}>{Math.round(weatherData.current.temp)}°</Text>
                </View> */}
              </View>
            </View>
            <ScrollView horizontal style={styles.hourlyScroll}>
              <View style={styles.hourlyForecast}>
                {hourlyForecast.map((hour, index) => (
                  <View key={index} style={styles.hourlyCapsule}>
                    <Text style={styles.hourValue}>{hour.time}</Text>
                    <Text style={styles.hourValue}>{hour.temp}°</Text>
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>
        </View>

        <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)', padding: 16, borderRadius: 10 }}>
          <Text style={styles.sectionTitle}>5-Денний прогноз</Text>
          <View style={styles.dailyForecast}>
            {weatherData.daily ? (
              weatherData.daily.slice(0, 10).map((day, index) => (
                <View key={index} style={styles.dailyRow}>
                  <Text style={styles.dayName}>{formatDayName(day.dt, index)}</Text>
                  <Text style={styles.dayTemp}>{day.temp.max}°</Text>
                  <Image source={require("../../shared/images/rectangle.png")} style={{ width: 70, height: 8 }} />
                  <Text style={styles.dayTemp}>{day.temp.min}°</Text>
                </View>
              ))
            ) : (
              <Text style={styles.dayName}>Дані не загружені</Text>
            )}
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}