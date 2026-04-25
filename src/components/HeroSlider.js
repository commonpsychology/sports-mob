// components/HeroSlider.js
import { useState, useEffect, useRef } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, Dimensions,
  ScrollView, ImageBackground,
} from "react-native";
import { RED,GOLD} from "../token";

const { width } = Dimensions.get("window");

const SLIDES = [
  {
    bg: require("../../assets/images/homepage1.png"),
    tag: "🇳🇵 राष्ट्रिय खेलकुद अभियान",
    title: "नेपालको खेलकुद\nक्रान्ति सुरु होस्",
    desc: "राष्ट्रिय खेलकुद विकास, स्वास्थ्य संवर्धन र युवा प्रतिभा उत्थानको लागि समर्पित मञ्च।",
    btn1: "अहिले सुरु गर्नुहोस्",
    btn2: "थप जान्नुहोस्",
  },
  {
    bg: require("../../assets/images/homepage3.png"),
    tag: "🏅 युवा प्रतिभा विकास",
    title: "युवा खेलाडीको\nसपना पूरा गरौं",
    desc: "देशभरका प्रतिभाशाली युवा खेलाडीहरूलाई उचित तालिम र अवसर प्रदान।",
    btn1: "खेलाडी दर्ता",
    btn2: "कार्यक्रम हेर्नुस्",
  },
  {
    bg: require("../../assets/images/homepage.png"),
    tag: "💪 स्वास्थ्य र समृद्धि",
    title: "स्वस्थ नागरिक,\nसमृद्ध नेपाल",
    desc: "खेलकुदको माध्यमबाट शारीरिक तन्दुरुस्ती र सामाजिक एकताको भावना जागृत।",
    btn1: "स्वास्थ्य केन्द्र",
    btn2: "हाम्रो कार्यक्रम",
  },
];

export default function HeroSlider({ onNavigate }) {
  const [active, setActive] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const t = setInterval(() => {
      const next = (active + 1) % SLIDES.length;
      ref.current?.scrollTo({ x: next * width, animated: true });
      setActive(next);
    }, 5000);
    return () => clearInterval(t);
  }, [active]);

  const onScroll = (e) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setActive(idx);
  };

  return (
    <View style={s.root}>
      <ScrollView
        ref={ref}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScroll}
      >
        {SLIDES.map((slide, i) => (
          <ImageBackground key={i} source={slide.bg} style={s.slide}>
            <View style={s.overlay} />
            <View style={s.content}>
              <View style={s.tag}>
                <Text style={s.tagTxt}>{slide.tag}</Text>
              </View>
              <Text style={s.title}>{slide.title}</Text>
              <Text style={s.desc}>{slide.desc}</Text>
              <View style={s.btns}>
                <TouchableOpacity style={s.btnP} onPress={() => onNavigate("register")}>
                  <Text style={s.btnPTxt}>{slide.btn1}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={s.btnS} onPress={() => onNavigate("programs")}>
                  <Text style={s.btnSTxt}>{slide.btn2}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ImageBackground>
        ))}
      </ScrollView>

      {/* Dots */}
      <View style={s.dots}>
        {SLIDES.map((_, i) => (
          <View key={i} style={[s.dot, i === active && s.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { height: 320, position: "relative" },
  slide: { width, height: 320 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(13,31,60,0.72)",
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: "flex-end",
    paddingBottom: 36,
  },
  tag: {
    backgroundColor: "rgba(255,255,255,0.15)",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  tagTxt: { color: "#fff", fontSize: 11, fontWeight: "600" },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
    lineHeight: 34,
    marginBottom: 8,
  },
  desc: {
    fontSize: 13,
    color: "rgba(255,255,255,0.82)",
    lineHeight: 20,
    marginBottom: 18,
  },
  btns: { flexDirection: "row", gap: 10 },
  btnP: {
    backgroundColor: RED,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 22,
  },
  btnPTxt: { color: "#fff", fontWeight: "700", fontSize: 13 },
  btnS: {
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  btnSTxt: { color: "#fff", fontWeight: "600", fontSize: 13 },
  dots: {
    position: "absolute",
    bottom: 12,
    alignSelf: "center",
    flexDirection: "row",
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.35)",
  },
  dotActive: {
    width: 20,
    backgroundColor: GOLD,
    borderRadius: 3,
  },
});