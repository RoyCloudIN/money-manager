import Ionicons from "@react-native-vector-icons/ionicons";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function OpenApplicationButton() {
  return (
    <Link href={"/application"}>
      <View className="bg-black p-4 flex-row justify-center items-center">
        <Text className="text-xl font-bold text-white">Open Application </Text>
        <Ionicons
          name="arrow-forward-circle-outline"
          size={24}
          color={"white"}
        />
      </View>
    </Link>
  );
}
