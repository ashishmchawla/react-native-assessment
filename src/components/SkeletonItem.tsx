import { View, StyleSheet } from "react-native";

const SkeletonItem = () => {
  return (
    <View style={styles.container}>
      <View style={styles.avatar} />
      <View style={styles.textContainer}>
        <View style={styles.lineShort} />
        <View style={styles.line} />
      </View>
    </View>
  );
};

export default SkeletonItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: 340,
    padding: 12,
    alignItems: "center"
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e0e0e0",
    marginRight: 12
  },
  textContainer: {
    flex: 1
  },
  line: {
    height: 10,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    marginBottom: 6
  },
  lineShort: {
    width: "80%",
    height: 10,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    marginBottom: 6
  }
});
