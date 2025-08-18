import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#B0C4DE",
    padding: 20,
    alignItems: "center",
  },
  backButton: {
    position: "absolute",
    top: 20,
    left: 20,
  },
  backText: {
    color: "black",
    fontSize: 16,
    // textDecorationLine: "underline",
  },
  icon: {
    width: 100,
    height: 100,
    marginVertical: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0D133F",
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginBottom: 10,
    backgroundColor: "#FFF",
    borderRadius: 8,
    paddingHorizontal: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: "#333",
  },
  clearButton: {
    padding: 5,
  },
  clearText: {
    fontSize: 20,
    color: "#666",
  },
  countryList: {
    width: "100%",
    maxHeight: 200,
    marginTop: 10,
    borderRadius: 8,
    backgroundColor: "#4A4A4A",
  },
  countryItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#666",
  },
  countryText: {
    fontSize: 16,
    color: "#FFF",
  },
  cityList: {
    width: "100%",
    maxHeight: 200,
    marginTop: 10,
    borderRadius: 8,
    backgroundColor: "#4A4A4A",
  },
  cityItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#666",
  },
  cityText: {
    fontSize: 16,
    color: "#FFF",
  },
  weatherButton: {
    backgroundColor: "#0284c7",
    padding: 15,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    marginTop: 20,
  },
  weatherButtonDisabled: {
    backgroundColor: "#9ca3af",
  },
  weatherButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  error: {
    color: "#dc2626",
    fontSize: 14,
    marginTop: 10,
  },
});