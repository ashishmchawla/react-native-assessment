import { View, Text, StyleSheet } from "react-native";

const PageHeader = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Users</Text>
    </View>
  );
};

export default PageHeader;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee"
  },
  title: {
    fontSize: 20,
    fontWeight: "bold"
  }
});
