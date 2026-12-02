import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { LanguageCode } from "../constants/translations";

type Props = {
  language: LanguageCode;
  farmerName?: string;
  onLogout: () => void;

};

export default function DashboardScreen({
  language,
  farmerName = "Farmer",
 onLogout,

}: Props) {
  const isHindi = language === "hi-IN";

  const text = {
    greeting: isHindi ? "नमस्ते किसान भाई!" : "Hello, Farmer!",
    subtitle: isHindi ? "आपका Agri-Mate में स्वागत है" : "Welcome to Agri-Mate",
    weather: isHindi ? "आज का मौसम" : "Today's Weather",
    weatherInfo: isHindi
      ? "मौसम की जानकारी जल्द आएगी"
      : "Weather updates coming soon",
    services: isHindi ? "कृषि सेवाएं" : "Farming Services",
    crop: isHindi ? "फसल सुझाव" : "Crop Recommendation",
    disease: isHindi ? "फसल रोग पहचानें" : "Disease Detection",
    ai: isHindi ? "AI कृषि सहायक" : "AI Farming Assistant",
    soil: isHindi ? "मिट्टी की जानकारी" : "Soil Information",
    recent: isHindi ? "किसान के लिए" : "For Farmers",
    tip: isHindi
      ? "फसल की अच्छी पैदावार के लिए मिट्टी की जांच जरूर करवाएं।"
      : "Test your soil regularly for better crop productivity.",
    home: isHindi ? "होम" : "Home",
    profile: isHindi ? "प्रोफाइल" : "Profile",
    help: isHindi ? "सहायता" : "Help",
  };

  const openFeature = (feature: string) => {
    Alert.alert(
      feature,
      isHindi
        ? "यह सुविधा जल्द ही उपलब्ध होगी।"
        : "This feature will be available soon.",
    );
  };

  const features = [
    {
      title: text.crop,
      subtitle: isHindi
        ? "अपनी जमीन के लिए सही फसल चुनें"
        : "Find the right crop for your land",
      icon: "sprout" as const,
      color: "#E7F4E8",
      iconColor: "#2E7D32",
    },
    {
      title: text.disease,
      subtitle: isHindi
        ? "फसल की फोटो से रोग पहचानें"
        : "Identify diseases using crop photos",
      icon: "leaf" as const,
      color: "#FFF1E3",
      iconColor: "#E58A24",
    },
    {
      title: text.ai,
      subtitle: isHindi
        ? "खेती से जुड़े सवाल पूछें"
        : "Ask questions about farming",
      icon: "robot" as const,
      color: "#EDEBFA",
      iconColor: "#6755B9",
    },
    {
      title: text.soil,
      subtitle: isHindi
        ? "मिट्टी के अनुसार सलाह पाएं"
        : "Get soil-based farming advice",
      icon: "terrain" as const,
      color: "#F8EDE3",
      iconColor: "#A56837",
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
       <View style={styles.header}>
  <View>
    <Text style={styles.brand}>Agri-Mate 🌱</Text>
    <Text style={styles.headerSubtitle}>
      {text.subtitle}
    </Text>
  </View>

  <Pressable
    style={styles.logoutButton}
    onPress={onLogout}
  >
    <MaterialCommunityIcons
      name="logout"
      size={23}
      color="#D32F2F"
    />
  </Pressable>
</View>

        {/* Welcome */}
        <View style={styles.welcomeCard}>
          <View style={styles.welcomeTextContainer}>
            <Text style={styles.greeting}>{text.greeting}</Text>
            <Text style={styles.farmerName}>{farmerName}</Text>
            <Text style={styles.welcomeDescription}>
              {isHindi
                ? "आज अपनी खेती को और स्मार्ट बनाएं।"
                : "Make your farming smarter today."}
            </Text>
          </View>

          <MaterialCommunityIcons
            name="account-cowboy-hat"
            size={85}
            color="#FFFFFF"
          />
        </View>

        {/* Weather */}
        <Text style={styles.sectionTitle}>{text.weather}</Text>

        <View style={styles.weatherCard}>
          <View style={styles.weatherIcon}>
            <MaterialCommunityIcons
              name="weather-partly-cloudy"
              size={42}
              color="#E99B2D"
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.weatherTitle}>{text.weather}</Text>
            <Text style={styles.weatherDescription}>{text.weatherInfo}</Text>
          </View>

          <MaterialCommunityIcons
            name="chevron-right"
            size={25}
            color="#56715B"
          />
        </View>

        {/* Farming Services */}
        <Text style={styles.sectionTitle}>{text.services}</Text>

        <View style={styles.featureGrid}>
          {features.map((feature, index) => (
            <Pressable
              key={index}
              style={({ pressed }) => [
                styles.featureCard,
                pressed && { opacity: 0.8 },
              ]}
              onPress={() => openFeature(feature.title)}
            >
              <View
                style={[styles.featureIcon, { backgroundColor: feature.color }]}
              >
                <MaterialCommunityIcons
                  name={feature.icon}
                  size={34}
                  color={feature.iconColor}
                />
              </View>

              <Text style={styles.featureTitle}>{feature.title}</Text>

              <Text style={styles.featureSubtitle}>{feature.subtitle}</Text>

              <MaterialCommunityIcons
                name="arrow-right-circle"
                size={23}
                color="#2E7D32"
                style={styles.featureArrow}
              />
            </Pressable>
          ))}
        </View>

        {/* Farming Tip */}
        <Text style={styles.sectionTitle}>{text.recent}</Text>

        <View style={styles.tipCard}>
          <MaterialCommunityIcons
            name="lightbulb-on"
            size={32}
            color="#E99B2D"
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.tipTitle}>
              {isHindi ? "आज की खेती की सलाह" : "Farming Tip"}
            </Text>
            <Text style={styles.tipDescription}>{text.tip}</Text>
          </View>
        </View>

        {/* Bottom Navigation */}
        <View style={styles.bottomNavigation}>
          <Pressable style={styles.navItem}>
            <MaterialCommunityIcons name="home" size={25} color="#2E7D32" />
            <Text style={styles.activeNavText}>{text.home}</Text>
          </Pressable>

          <Pressable
            style={styles.navItem}
            onPress={() => openFeature(text.profile)}
          >
            <MaterialCommunityIcons
              name="account-circle-outline"
              size={25}
              color="#7A897C"
            />
            <Text style={styles.navText}>{text.profile}</Text>
          </Pressable>

          <Pressable
            style={styles.navItem}
            onPress={() => openFeature(text.help)}
          >
            <MaterialCommunityIcons
              name="help-circle-outline"
              size={25}
              color="#7A897C"
            />
            <Text style={styles.navText}>{text.help}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F8F2",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
  },
  brand: {
    fontSize: 24,
    fontWeight: "800",
    color: "#245C35",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#758477",
    marginTop: 3,
  },
  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#E5F1E3",
    alignItems: "center",
    justifyContent: "center",
  },
  welcomeCard: {
    backgroundColor: "#2E7D32",
    borderRadius: 22,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
  },
  welcomeTextContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: "#E5F3E5",
  },
  farmerName: {
    fontSize: 25,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: 5,
  },
  welcomeDescription: {
    fontSize: 12,
    color: "#E5F3E5",
    marginTop: 9,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#243C29",
    marginTop: 25,
    marginBottom: 13,
  },
  weatherCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    elevation: 2,
  },
  weatherIcon: {
    width: 58,
    height: 58,
    backgroundColor: "#FFF3DC",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  weatherTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#263D2C",
  },
  logoutButton: {
  width: 46,
  height: 46,
  borderRadius: 14,
  backgroundColor: '#FCE8E6',
  alignItems: 'center',
  justifyContent: 'center',
},
  weatherDescription: {
    fontSize: 12,
    color: "#788579",
    marginTop: 5,
  },
  featureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  featureCard: {
    width: "48%",
    minHeight: 190,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    elevation: 2,
  },
  featureIcon: {
    width: 57,
    height: 57,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#263D2C",
  },
  featureSubtitle: {
    fontSize: 11,
    color: "#7A887B",
    marginTop: 6,
    lineHeight: 16,
  },
  featureArrow: {
    position: "absolute",
    right: 12,
    bottom: 12,
  },
  tipCard: {
    backgroundColor: "#FFF8E9",
    borderRadius: 17,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#4D422C",
  },
  tipDescription: {
    fontSize: 12,
    color: "#766B56",
    lineHeight: 19,
    marginTop: 5,
  },
  bottomNavigation: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 13,
    marginTop: 25,
    flexDirection: "row",
    justifyContent: "space-around",
    elevation: 3,
  },
  navItem: {
    alignItems: "center",
    gap: 4,
  },
  activeNavText: {
    fontSize: 11,
    color: "#2E7D32",
    fontWeight: "800",
  },
  navText: {
    fontSize: 11,
    color: "#7A897C",
  },
});
