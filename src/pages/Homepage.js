import { View, ScrollView } from "react-native";
import { NavProvider, useNav } from "../components/NavigationContext";
import TopHeader        from "../components/TopHeader";
import BottomTabBar     from "../components/BottomTabBar";
import HeroSlider       from "../components/HeroSlider";
import StatsBar         from "../components/StatsBar";
import FeatureSection   from "../components/FeatureSection";
import ProgramSection   from "../components/ProgramSection";
import LoginPage        from "./LoginPage";
import RegisterPage     from "./RegisterPage";
import ResetPasswordPage from "./ResetPasswordPage";
import VerifyOtpPage    from "./VerifyOtpPage";
import SportsPage       from "./SportsPage";
import NewsPage         from "./NewsPage";
import ProfilePage      from "./ProfilePage";
import { useState }     from "react";

function AppInner() {
  const { screen, params, navigate } = useNav();
  const [activeTab, setActiveTab] = useState("home");

  const handleTab = (tab) => {
    setActiveTab(tab);
    navigate(tab);
  };

  // Full-screen pages — no header/tabs
  if (screen === "login")          return <LoginPage onNavigate={navigate} />;
  if (screen === "register")       return <RegisterPage onNavigate={navigate} />;
  if (screen === "reset-password") return <ResetPasswordPage onNavigate={navigate} />;
  if (screen === "verify-otp")     return <VerifyOtpPage onNavigate={navigate} params={params} />;

  // Pages with header + tabs
  const renderContent = () => {
    if (screen === "sports")  return <SportsPage />;
    if (screen === "news")    return <NewsPage />;
    if (screen === "profile") return <ProfilePage onNavigate={navigate} />;
    return (
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <HeroSlider     onNavigate={navigate} />
        <StatsBar />
        <FeatureSection />
        <ProgramSection onNavigate={navigate} />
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