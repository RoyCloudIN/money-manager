import BalanceCard from "@/components/BalanceCard";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaView
      className="flex-1 bg-background p-4"
      edges={["top", "left", "bottom"]}
    >
      <BalanceCard income={500} expense={300} balance={100} />
    </SafeAreaView>
  );
}
