import { router } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View, type ImageSourcePropType } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// The midsemester screen (SEN313 Figma), rebuilt with flexbox only.
// No position: "absolute" anywhere in this file.

// The midsemester design's own palette, kept local because this screen
// recreates another app's look rather than using the lab's theme.
const MID = {
  bg: "#0C100F",
  card: "#141B18",
  highlight: "#273731",
  chip: "#2E3A35",
  pillBg: "#1E2925",
  pillBorder: "#3B5249",
  cream: "#FBF3EB",
  green: "#6FCF97",
} as const;

const img = {
  info: require("../../assets/images/midsemester/icon-info.png"),
  back: require("../../assets/images/midsemester/icon-back.png"),
  up: require("../../assets/images/midsemester/icon-chevron-up.png"),
  right: require("../../assets/images/midsemester/icon-chevron-right.png"),
  plant: require("../../assets/images/midsemester/plant.png"),
  map: require("../../assets/images/midsemester/map.png"),
  wind: require("../../assets/images/midsemester/stock-wind.png"),
  solar: require("../../assets/images/midsemester/stock-solar.png"),
  city: require("../../assets/images/midsemester/invest-city.png"),
  house: require("../../assets/images/midsemester/invest-house.png"),
  home: require("../../assets/images/midsemester/icon-home.png"),
  energy: require("../../assets/images/midsemester/icon-energy.png"),
  invest: require("../../assets/images/midsemester/icon-invest.png"),
  feed: require("../../assets/images/midsemester/icon-feed.png"),
};

const STOCKS = [
  { id: "wind", image: img.wind, change: "0.523", rate: "15.8%", term: "returns in 3 months" },
  { id: "solar", image: img.solar, change: "0.267", rate: "7.5%", term: "returns in 9 months" },
];

const MENU: { label: string; icon: ImageSourcePropType; size: { width: number; height: number } }[] = [
  { label: "Home", icon: img.home, size: { width: 20, height: 18 } },
  { label: "Energy", icon: img.energy, size: { width: 15, height: 22 } },
  { label: "Invest", icon: img.invest, size: { width: 24, height: 24 } },
  { label: "Feed", icon: img.feed, size: { width: 20, height: 16 } },
];

export default function TaskTwo() {
  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={() => router.back()} hitSlop={12}>
          <Image source={img.back} style={styles.headerIcon} />
        </Pressable>
        <Image source={img.info} style={styles.headerIcon} />
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <View style={styles.totalCard}>
          <View style={styles.totalText}>
            <View style={styles.chip}>
              <Image source={img.up} style={styles.chevronUp} />
              <Text style={styles.greenText}>5.041% aggregated increase</Text>
            </View>
            <Text style={styles.totalLabel}>Total investment</Text>
            <Text style={styles.totalValue}>$4,251.56</Text>
          </View>
          <Image source={img.plant} style={styles.plant} />
        </View>

        <Image source={img.map} style={styles.map} />

        <View style={styles.section}>
          <SectionTitle title="Available Stocks" />
          <View style={styles.cardRow}>
            {STOCKS.map((s) => (
              <View key={s.id} style={styles.card}>
                <Image source={s.image} style={styles.cardImage} />
                <View style={styles.cardNameRow}>
                  <Text style={styles.cardName}>Millmando</Text>
                  <View style={styles.chip}>
                    <Image source={img.up} style={styles.chevronUp} />
                    <Text style={styles.greenText}>{s.change}</Text>
                  </View>
                </View>
                <Text style={styles.returns}>
                  {s.rate}
                  <Text style={styles.returnsLight}> {s.term}</Text>
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionTitle title="Active investments" />
          <View style={styles.cardRow}>
            {[img.city, img.house].map((source, i) => (
              <View key={i} style={styles.card}>
                <Image source={source} style={styles.cardImage} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {MENU.map((m) => (
          <View key={m.label} style={styles.menuItem}>
            <Image source={m.icon} style={m.size} />
            <Text style={styles.menuText}>{m.label}</Text>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.seeAll}>
        <Text style={styles.seeAllText}>See all</Text>
        <Image source={img.right} style={styles.chevronRight} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Parent: fills the screen, children stack top to bottom.
  screen: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: MID.bg,
  },
  // Header: fixed height, no flex.
  header: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  headerIcon: {
    width: 24,
    height: 24,
  },
  // Body: flex: 1 on the ScrollView's own style, so it takes the height the
  // header and footer leave. Not on contentContainerStyle: there it would pin
  // the content to the viewport height and the body would stop scrolling.
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    gap: 16,
  },
  totalCard: {
    height: 84,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 8,
    borderRadius: 16,
    backgroundColor: MID.highlight,
  },
  totalText: {
    flex: 1,
    paddingHorizontal: 5,
    gap: 2,
  },
  plant: {
    width: 96,
    height: 101,
    marginTop: -17,
    opacity: 0.7,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 4,
    paddingVertical: 2,
    gap: 2,
    borderRadius: 20,
    backgroundColor: MID.chip,
  },
  chevronUp: {
    width: 11,
    height: 11,
  },
  greenText: {
    color: MID.green,
    fontSize: 10,
    fontWeight: "300",
  },
  totalLabel: {
    color: MID.cream,
    fontSize: 12,
    fontWeight: "300",
  },
  totalValue: {
    color: MID.cream,
    fontSize: 16,
    fontWeight: "600",
  },
  map: {
    width: "100%",
    height: 158,
    borderRadius: 16,
  },
  section: {
    gap: 10,
  },
  sectionHeader: {
    height: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    color: MID.cream,
    fontSize: 16,
  },
  seeAll: {
    height: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: MID.pillBorder,
    backgroundColor: MID.pillBg,
  },
  seeAllText: {
    color: MID.cream,
    fontSize: 14,
  },
  chevronRight: {
    width: 16,
    height: 16,
  },
  cardRow: {
    flexDirection: "row",
    gap: 8,
  },
  card: {
    flex: 1,
    padding: 8,
    gap: 4,
    borderRadius: 16,
    backgroundColor: MID.card,
  },
  cardImage: {
    width: "100%",
    height: 120,
    borderRadius: 8,
  },
  cardNameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardName: {
    color: MID.cream,
    fontSize: 16,
    fontWeight: "500",
  },
  returns: {
    color: MID.cream,
    fontSize: 12,
  },
  returnsLight: {
    fontWeight: "200",
  },
  // Footer: no flex, sits under the ScrollView because it comes after it.
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: MID.bg,
  },
  menuItem: {
    width: 66,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  menuText: {
    color: MID.cream,
    fontSize: 12,
    fontWeight: "300",
  },
});
