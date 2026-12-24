import { Text, View, StyleSheet, ScrollView, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import Footer from "@/components/layout/footer";
import { colors } from "@/constants/theme";

const leftList = [
  "Production Design",
  "Set Design",
  "Art Direction",
  "Props & Dressing",
];

const rightList = [
  "Location Scouting",
  "Costume Design",
  "Set Construction",
  "Budget Tracking",
];

export default function Home() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 760;


  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right"]}
    >

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* Header / Navigation */}
        <View style={styles.header}>
          <Text style={styles.logo}>Art Prep</Text>

          <Link href="/login" style={styles.login}>
            Log In
          </Link>
        </View>

        {/* MAIN CONTENT */}
        <View style={styles.content}>

          {/* HERO SECTION */}
          <View style={styles.hero}>
            <View style={styles.heroLine}>
              <Text
                style={[
                  styles.heroText,
                  !isDesktop && styles.mobileHeroText,
                ]}
              >
                Something For The{"\n"}
                Art Department
              </Text>
            </View>
          </View>

          {/* TWO COLUMN SECTION */}
          <View
            style={[
              styles.listContainer,
              !isDesktop && styles.mobileListContainer,
            ]}
          >

            {/* LEFT COLUMN */}
            <View style={styles.column}>
              {leftList.map((item, index) => (
                <Text key={index} style={styles.listItem}>
                  {item}
                </Text>
              ))}
            </View>

            {/* Right Column */}
            <View style={styles.column}>
              {rightList.map((item, index) => (
                <Text key={index} style={styles.listItem}>
                  {item}
                </Text>
              ))}
            </View>

          </View>

          {/* TAGLINE */}
          <View style={styles.taglineContainer}>
            <Text style={styles.tagline}>
              Plan. Shoot. Analyse
            </Text>
          </View>

        </View>
      </ScrollView>

      {/* Footer */}
      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    flexGrow: 1,
  },

  // Header
  header: {
    width: "88%",
    maxWidth: 1010,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 40,
  },

  logo: {
    color: colors.white,
    fontSize: 26,
    fontWeight: "bold",
  },

  login: {
    color: colors.white,
    fontSize: 24,
    fontWeight: "bold",
    textDecorationLine: "none",
  },

  // Content Wrapper
  content: {
    flex: 1,
    width: "77%",
    maxWidth: 880,
    alignSelf: "center",
    paddingTop: 120,
    paddingBottom: 35,
  },

  // Hero
  hero: {
    alignItems: "flex-start",
  },

  heroLine: {
    alignSelf: "flex-start",
    borderBottomWidth: 3,
    borderBottomColor: "#168BCB",
  },

  heroText: {
    color: "#FFFFFF",
    fontSize: 50,
    lineHeight: 61,
    fontWeight: "bold"
  },

  mobileHeroText: {
    fontSize: 34,
    lineHeight: 43,
  },

  // Lists
  listContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    marginTop: 95,
    gap: 30,
  },

  mobileListContainer: {
    flexDirection: "column",
    gap: 35,
    marginTop: 60,
  },

  column: {
    flex: 1,
    gap: 12,
  },

  listItem: {
    color: "#FFFFFF",
    fontSize: 25,
    lineHeight: 33,
    fontWeight: "bold",
  },

  // TagLine
  taglineContainer: {
    alignItems: "center",
    marginTop: "auto",
    paddingTop: 70,
  },

  tagline: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },

});
