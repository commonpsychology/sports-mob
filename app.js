import { NavProvider, useNav } from "./src/components/NavigationContext";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Homepage from "./src/pages/Homepage";
import SplashScreen from "./src/pages/SplashScreen";

function RootNavigator() {
  const { screen, navigate } = useNav();

  if (screen === "splash") return <SplashScreen onDone={() => navigate("home")} />;
  if (screen === "home")   return <Homepage />;

  // fallback for future screens
  return <Homepage />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavProvider>
        <RootNavigator />
      </NavProvider>
    </SafeAreaProvider>
  );
}