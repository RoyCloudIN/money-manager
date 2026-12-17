import { View, Text } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import { formatCurrency } from "@/service/currency.service";

type BalanceCardProps = {
  balance: number;
  income: number;
  expense: number;
};

export default function BalanceCard({ balance, income, expense }: BalanceCardProps) {
  return (
    <View className="rounded-3xl bg-textPrimary p-8">
      <Text className="text-base font-medium text-white/80">Balance</Text>

      <Text className="mt-1 text-4xl font-bold tracking-tight text-white">
        {formatCurrency(balance)}
      </Text>

      <View className="my-5 h-px bg-white/20" />

      <View className="flex-row items-center justify-between">
        <View className="flex-1 flex-row items-center">
          <View className="h-11 w-11 items-center justify-center rounded-full bg-accent -rotate-45">
            <Ionicons
              name="arrow-back"
              size={24}
              color="#085F63"
            />
          </View>

          <View className="ml-3">
            <Text className="text-sm text-white/80">Income</Text>
            <Text className="text-lg font-bold text-accent">
              {formatCurrency(income)}
            </Text>
          </View>
        </View>

        <View className="flex-1 flex-row items-center justify-start">
          <View className="h-11 w-11 items-center justify-center rounded-full bg-[#FFB7AE] -rotate-45">
            <Ionicons
              name="arrow-forward"
              size={24}
              color="#8F2D24"
            />
          </View>

          <View className="ml-3">
            <Text className="text-sm text-white/80">Expense</Text>
            <Text className="text-lg font-bold text-[#FFB7AE]">
              {formatCurrency(expense)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
