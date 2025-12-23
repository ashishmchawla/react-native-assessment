import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { User } from "../types/user";

interface Props {
  user: User;
}

const UserItem: React.FC<Props> = ({ user }) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: user.picture.thumbnail }} style={styles.avatar} />
      <View>
        <Text style={styles.name}>
          {user.name.first} {user.name.last}
        </Text>
        <Text>{user.email}</Text>
      </View>
    </View>
  );
};

export default React.memo(UserItem);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 12,
    alignItems: "center"
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12
  },
  name: {
    fontWeight: "bold"
  }
});
