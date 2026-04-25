import { View } from "react-native";
import { NavProvider, useNav } from "../components/NavigationContext";
import TopHeader     from "../components/TopHeader";
import BottomTabBar  from "../components/BottomTabBar";
import HeroSlider    from "../components/HeroSlider";
import StatsBar      from "../components/StatsBar";
import FeatureSection  from "../components/FeatureSection";
import ProgramSection  from "../components/ProgramSection";
import LoginPage     from "./LoginPage";
import RegisterPage  from "./RegisterPage";
import ResetPasswordPage from "./ResetPasswordPage";
import SportsPage    from "./SportsPage";
import NewsPage      from "./NewsPage";
import ProfilePage   from "./ProfilePage";
import { ScrollView } from "react-native";
import { useState }  from "react";

function AppInner() {
  const { screen, navigate } = useNav();
  const [activeTab, setActiveTab] = useState("home");

  const handleTab = (tab) => {
    setActiveTab(tab);
    navigate(tab);
  };

  // Screens that replace the whole page (no header/tabs)
  if (screen === "login")          return <LoginPage onNavigate={navigate} />;
  if (screen === "register")       return <RegisterPage onNavigate={navigate} />;
  if (screen === "reset-password") return <ResetPasswordPage onNavigate={navigate} />;

  // Screens with header + tabs
  const renderContent = () => {
    if (screen === "sports")  return <SportsPage />;
    if (screen === "news")    return <NewsPage />;
    if (screen === "profile") return <ProfilePage onNavigate={navigate} />;
    // default: home
    return (
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <HeroSlider      onNavigate={navigate} />
        <StatsBar />
        <FeatureSection />
        <ProgramSection  onNavigate={navigate} />
      </ScrollView>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F4F6FB" }}>
      <TopHeader onNavigate={navigate} />
      {renderContent()}
      <BottomTabBar active={activeTab} onPress={handleTab} />
    </View>
  );
}

export default function Homepage() {
  return (
    <NavProvider>
      <AppInner />
    </NavProvider>
  );
}