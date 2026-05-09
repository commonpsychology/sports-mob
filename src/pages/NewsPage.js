// components/NewsPage.js
import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { DARK_BLUE, RED } from "../token";

const CATEGORIES = [
  { id: "all",      label: "सबै" },
  { id: "cricket",  label: "क्रिकेट" },
  { id: "football", label: "फुटबल" },
  { id: "national", label: "राष्ट्रिय" },
  { id: "intl",     label: "अन्तर्राष्ट्रिय" },
];

const NEWS = [
  {
    id: 1,
    category: "cricket",
    categoryLabel: "क्रिकेट",
    title: "नेपालले ODI श्रृंखलामा भारतलाई ३ विकेटले हरायो",
    excerpt:
      "त्रिभुवन विश्वविद्यालय क्रिकेट मैदानमा खेलिएको रोमाञ्चक खेलमा नेपालले ऐतिहासिक जित हासिल गर्यो।",
    body:
      "त्रिभुवन विश्वविद्यालय क्रिकेट मैदानमा खेलिएको रोमाञ्चक खेलमा नेपालले ऐतिहासिक जित हासिल गर्यो। कप्तान रोहित पौडेलको नेतृत्वमा नेपाली टोलीले भारतको ३०२ रनको लक्ष्य ३ विकेट गुमाएर पूरा गर्यो। दीपेन्द्र सिंह एरीले ११७ रन बनाउँदै म्यान अफ द म्याच पुरस्कार जिते।",
    time: "२ घण्टा पहिले",
    emoji: "🏏",
    color: "#1E3A5F",
    hot: true,
  },
  {
    id: 2,
    category: "football",
    categoryLabel: "फुटबल",
    title: "मार्टिनो कप फाइनलमा मनाङ मर्स्याङ्दी क्लब",
    excerpt:
      "मनाङले सेमिफाइनलमा थ्री स्टार क्लबलाई २-१ ले हराउँदै फाइनलमा प्रवेश गरेको छ।",
    body:
      "मनाङले सेमिफाइनलमा थ्री स्टार क्लबलाई २-१ ले हराउँदै मार्टिनो कप फाइनलमा प्रवेश गरेको छ। दशरथ रंगशालामा खेलिएको यस म्याचमा मनाङका विदेशी खेलाडीहरूले उत्कृष्ट प्रदर्शन गरे। फाइनल आउँदो शनिबार हुने छ।",
    time: "५ घण्टा पहिले",
    emoji: "⚽",
    color: "#15803D",
    hot: false,
  },
  {
    id: 3,
    category: "national",
    categoryLabel: "राष्ट्रिय",
    title: "SAG २०२५ को लागि नेपाल ओलम्पिक समितिको तयारी सुरु",
    excerpt:
      "दक्षिण एशियाली खेलकुद प्रतियोगिताका लागि नेपाली खेलाडीहरूको छनौट प्रक्रिया सुरु भएको छ।",
    body:
      "दक्षिण एशियाली खेलकुद प्रतियोगिताका लागि नेपाली खेलाडीहरूको छनौट प्रक्रिया सुरु भएको छ। नेपाल ओलम्पिक समितिले विभिन्न खेल विधाका लागि छनौट शिविर सञ्चालन गर्ने जनाएको छ। यस पटक नेपालले ५० भन्दा बढी स्वर्ण पदकको लक्ष्य राखेको छ।",
    time: "१ दिन पहिले",
    emoji: "🏅",
    color: "#7C3AED",
    hot: false,
  },
  {
    id: 4,
    category: "intl",
    categoryLabel: "अन्तर्राष्ट्रिय",
    title: "IPL २०२५: मुम्बई इन्डियन्सले CSK लाई हरायो",
    excerpt:
      "रोमाञ्चक म्याचमा मुम्बई इन्डियन्सले चेन्नाई सुपर किंग्सलाई अन्तिम ओभरमा ५ रनले पराजित गर्यो।",
    body:
      "रोमाञ्चक म्याचमा मुम्बई इन्डियन्सले चेन्नाई सुपर किंग्सलाई अन्तिम ओभरमा ५ रनले पराजित गर्यो। रोहित शर्माले ७८ रनको महत्वपूर्ण पारी खेले। अन्तिम ओभरमा CSK लाई ११ रन चाहिएकोमा MI का गेंदबाजले केवल ५ रन दिए।",
    time: "१ दिन पहिले",
    emoji: "🏆",
    color: "#B45309",
    hot: true,
  },
  {
    id: 5,
    category: "cricket",
    categoryLabel: "क्रिकेट",
    title: "रोहित पौडेलले T20 मा शतक बनाए",
    excerpt:
      "नेपाली युवा क्रिकेटर रोहित पौडेलले अन्तर्राष्ट्रिय T20 म्याचमा पहिलो शतक बनाउन सफल भए।",
    body:
      "नेपाली युवा क्रिकेटर रोहित पौडेलले अन्तर्राष्ट्रिय T20 म्याचमा पहिलो शतक बनाउन सफल भए। उनले मात्र ५८ बलमा १०४ रन बनाए जसमा ९ चौका र ७ छक्का समावेश थियो। यो T20 क्रिकेटमा नेपालको तर्फबाट बनेको पहिलो शतक हो।",
    time: "२ दिन पहिले",
    emoji: "🏏",
    color: "#1E3A5F",
    hot: false,
  },
  {
    id: 6,
    category: "national",
    categoryLabel: "राष्ट्रिय",
    title: "काठमाडौँमा नयाँ स्पोर्टस कम्प्लेक्स निर्माण हुने",
    excerpt:
      "सरकारले काठमाडौँको बाहिरी क्षेत्रमा आधुनिक स्पोर्टस कम्प्लेक्स बनाउने घोषणा गरेको छ।",
    body:
      "सरकारले काठमाडौँको बाहिरी क्षेत्रमा आधुनिक स्पोर्टस कम्प्लेक्स बनाउने घोषणा गरेको छ। यस कम्प्लेक्समा अन्तर्राष्ट्रिय स्तरका विभिन्न खेल सुविधाहरू उपलब्ध गराइने छ। निर्माण कार्य आगामी वर्षदेखि सुरु हुने र तीन वर्षमा सम्पन्न गर्ने लक्ष्य राखिएको छ।",
    time: "३ दिन पहिले",
    emoji: "🏟️",
    color: "#0369A1",
    hot: false,
  },
];

export default function NewsPage({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? NEWS
      : NEWS.filter((n) => n.category === activeCategory);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <ScrollView style={s.page} showsVerticalScrollIndicator={false}>

      {/* Page header */}
      <View style={s.pageHeader}>
        <Text style={s.pageTitle}>📰 समाचार</Text>
        <Text style={s.pageSub}>खेलकुद जगतका ताजा खबरहरू</Text>
      </View>

      {/* Category pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.pillRow}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[s.pill, activeCategory === cat.id && s.pillActive]}
            onPress={() => setActiveCategory(cat.id)}
          >
            <Text style={[s.pillTxt, activeCategory === cat.id && s.pillTxtActive]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Featured article */}
      {featured && (
        <TouchableOpacity
          style={s.featured}
          activeOpacity={0.85}
          onPress={() => onNavigate("article-detail", featured)}
        >
          <View style={[s.featuredIconBg, { backgroundColor: featured.color }]}>
            <Text style={s.featuredEmoji}>{featured.emoji}</Text>
          </View>
          <View style={s.featuredMeta}>
            <View style={s.featuredBadgeRow}>
              <View style={[s.catBadge, { backgroundColor: featured.color }]}>
                <Text style={s.catBadgeTxt}>{featured.categoryLabel}</Text>
              </View>
              {featured.hot && (
                <View style={s.hotBadge}>
                  <Text style={s.hotTxt}>🔥 ट्रेन्डिङ</Text>
                </View>
              )}
            </View>
            <Text style={s.featuredTitle}>{featured.title}</Text>
            <Text style={s.featuredExcerpt} numberOfLines={2}>
              {featured.excerpt}
            </Text>
            <Text style={s.featuredTime}>{featured.time}</Text>
          </View>
        </TouchableOpacity>
      )}

      {/* Rest of the articles */}
      {rest.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>थप समाचार</Text>
          {rest.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={s.card}
              activeOpacity={0.8}
              onPress={() => onNavigate("article-detail", item)}
            >
              <View style={[s.cardIconBg, { backgroundColor: item.color + "18" }]}>
                <Text style={s.cardEmoji}>{item.emoji}</Text>
              </View>
              <View style={s.cardBody}>
                <View style={s.cardMeta}>
                  <View style={[s.catBadge, { backgroundColor: item.color }]}>
                    <Text style={s.catBadgeTxt}>{item.categoryLabel}</Text>
                  </View>
                  {item.hot && <Text style={s.hotSmall}>🔥</Text>}
                </View>
                <Text style={s.cardTitle} numberOfLines={2}>{item.title}</Text>
                <Text style={s.cardTime}>{item.time}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {filtered.length === 0 && (
        <View style={s.empty}>
          <Text style={s.emptyEmoji}>🗞️</Text>
          <Text style={s.emptyTxt}>यस श्रेणीमा अहिले समाचार छैन</Text>
        </View>
      )}

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F4F6FB" },

  pageHeader: { padding: 16, paddingBottom: 8 },
  pageTitle: { fontSize: 22, fontWeight: "800", color: DARK_BLUE },
  pageSub: { fontSize: 12, color: "#7F8C8D", marginTop: 2 },

  /* Pills */
  pillRow: { paddingHorizontal: 14, paddingVertical: 10, gap: 8 },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
  },
  pillActive: { backgroundColor: DARK_BLUE, borderColor: DARK_BLUE },
  pillTxt: { fontSize: 13, fontWeight: "600", color: "#4B5563" },
  pillTxtActive: { color: "#fff" },

  /* Featured */
  featured: {
    margin: 16,
    borderRadius: 16,
    backgroundColor: "#fff",
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  featuredIconBg: {
    height: 140,
    alignItems: "center",
    justifyContent: "center",
  },
  featuredEmoji: { fontSize: 64 },
  featuredMeta: { padding: 14 },
  featuredBadgeRow: { flexDirection: "row", gap: 8, marginBottom: 8 },
  catBadge: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  catBadgeTxt: { color: "#fff", fontSize: 11, fontWeight: "700" },
  hotBadge: {
    backgroundColor: "#FEF3C7",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  hotTxt: { color: "#92400E", fontSize: 11, fontWeight: "700" },
  featuredTitle: { fontSize: 17, fontWeight: "800", color: DARK_BLUE, marginBottom: 6 },
  featuredExcerpt: { fontSize: 13, color: "#4B5563", lineHeight: 19, marginBottom: 8 },
  featuredTime: { fontSize: 11, color: "#9CA3AF" },

  /* Section */
  section: { paddingHorizontal: 16 },
  sectionTitle: { fontSize: 16, fontWeight: "800", color: DARK_BLUE, marginBottom: 10 },

  /* Cards */
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    gap: 12,
    alignItems: "center",
  },
  cardIconBg: {
    width: 60,
    height: 60,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  cardEmoji: { fontSize: 30 },
  cardBody: { flex: 1 },
  cardMeta: { flexDirection: "row", gap: 6, marginBottom: 5, alignItems: "center" },
  hotSmall: { fontSize: 14 },
  cardTitle: { fontSize: 14, fontWeight: "700", color: DARK_BLUE, lineHeight: 20 },
  cardTime: { fontSize: 11, color: "#9CA3AF", marginTop: 4 },

  /* Empty */
  empty: { alignItems: "center", paddingTop: 60 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyTxt: { fontSize: 14, color: "#9CA3AF" },
});