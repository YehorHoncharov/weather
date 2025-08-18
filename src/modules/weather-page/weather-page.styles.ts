import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    marginVertical: 35,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  cityName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  currentTemp: {
    fontSize: 48,
    fontWeight: '300',
    marginVertical: 8,
    color: 'white',
  },
  weatherCondition: {
    fontSize: 18,
    color: '#666',
    textTransform: 'capitalize',
    
  },
  detailsContainer: {
    // backgroundColor: '#f5f5f5',
    borderRadius: 10,
    padding: 16,
    // marginBottom: 20,
    
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    
  },
  detailText: {
    fontSize: 16,
    color: 'white',
    opacity: 0.8,
  },
sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: 'white',
  },
  divider2: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginVertical: 8,
  },
  hourlyContainer: {
    flex: 1,
    flexDirection: 'column',
  },
  hourlyHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 8,
    alignItems: 'center',
  },
  currentWeather: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentTempCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },

  hourlyScroll: {
    flex: 1,
  },
  hourlyForecast: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  hourlyCapsule: {
    alignItems: 'center',
    width: 58, 
    height: 90, 
    backgroundColor: 'rgba(0, 0, 0, 0.2)', 
    borderRadius: 90, 
    padding: 7, 
    marginRight: 10, 
    justifyContent: 'space-around',
  },
  hourHeader: {
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
    fontSize: 16,
  },
  hourValue: {
    textAlign: 'center',
    color: 'white',
    fontSize: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 10,
  },
  dailyForecast: {
    marginBottom: 20,
  },
  dailyRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dayName: {
    flex: 2,
    fontSize: 16,
    fontWeight: 500,
    color: "white"
  },
  dayTemp: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 500,
    color: "white"
  },
});