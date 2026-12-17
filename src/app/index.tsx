import "@/app/global.css";
import OpenApplicationButton from "@/components/OpenApplicationButton";
import { View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <OpenApplicationButton />
    </View>
  );
}
