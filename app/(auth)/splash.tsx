import React, { useEffect, useRef, useState } from 'react';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { BookOpen, FileText, ArrowRightLeft, ScanLine } from 'lucide-react-native';
import { colors } from '@/theme/colors';
import { AppButton } from '@/components/AppButton';

const SCREEN_W = Dimensions.get('window').width;

const features = [
  {
    title: 'Create & Edit',
    description: 'Build polished PDFs, Word docs, spreadsheets and presentations from scratch.',
    icon: FileText,
    color: '#EF4444',
    bg: '#FEF2F2',
  },
  {
    title: 'Convert & Transform',
    description: 'Switch between any document format instantly — PDF, DOCX, XLSX and more.',
    icon: ArrowRightLeft,
    color: '#2563EB',
    bg: '#EFF6FF',
  },
  {
    title: 'Scan & Extract',
    description: 'Use your camera to scan physical documents with OCR text extraction.',
    icon: ScanLine,
    color: '#16A34A',
    bg: '#F0FDF4',
  },
];

export default function SplashScreen() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 1, duration: 700, useNativeDriver: true, delay: 200 }),
    ]).start();

    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % features.length;
        scrollViewRef.current?.scrollTo({ x: next * SCREEN_W, animated: true });
        return next;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Brand Header */}
      <Animated.View style={[styles.brand, { opacity: fadeAnim }]}>
        <View style={styles.logoWrap}>
          <BookOpen size={wp(9)} color={colors.primary} />
        </View>
        <Text style={styles.appName}>DocuForge</Text>
        <Text style={styles.tagline}>Your all-in-one document studio</Text>
      </Animated.View>

      {/* Feature Carousel */}
      <Animated.View
        style={[
          styles.carouselWrap,
          {
            opacity: slideAnim,
            transform: [{ translateY: slideAnim.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }],
          },
        ]}
      >
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          scrollEventThrottle={16}
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            setCurrentSlide(Math.round(e.nativeEvent.contentOffset.x / SCREEN_W));
          }}
        >
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <View key={i} style={[styles.slide, { width: SCREEN_W }]}>
                <View style={[styles.slideIconWrap, { backgroundColor: f.bg }]}>
                  <Icon size={wp(14)} color={f.color} />
                </View>
                <Text style={styles.slideTitle}>{f.title}</Text>
                <Text style={styles.slideDesc}>{f.description}</Text>
              </View>
            );
          })}
        </ScrollView>

        {/* Dots */}
        <View style={styles.dots}>
          {features.map((_, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => {
                setCurrentSlide(i);
                scrollViewRef.current?.scrollTo({ x: i * SCREEN_W, animated: true });
              }}
            >
              <View
                style={[
                  styles.dot,
                  i === currentSlide
                    ? styles.dotActive
                    : styles.dotInactive,
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      {/* CTA Buttons */}
      <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
        <AppButton
          title="Get Started"
          onPress={() => router.push('/(auth)/signup')}
          size="lg"
          variant="primary"
          style={styles.primaryBtn}
        />
        <AppButton
          title="I already have an account"
          onPress={() => router.push('/(auth)/login')}
          size="lg"
          variant="ghost"
          style={styles.ghostBtn}
        />
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'space-between',
    paddingVertical: hp(3),
  },

  /* Brand */
  brand: {
    alignItems: 'center',
    paddingTop: hp(2),
    gap: hp(0.8),
  },
  logoWrap: {
    width: wp(20),
    height: wp(20),
    borderRadius: wp(10),
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1),
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  appName: {
    fontSize: wp(8),
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: wp(3.8),
    color: colors.gray500,
    fontWeight: '500',
  },

  /* Carousel */
  carouselWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  slide: {
    alignItems: 'center',
    paddingHorizontal: wp(8),
    justifyContent: 'center',
    gap: hp(2),
  },
  slideIconWrap: {
    width: wp(36),
    height: wp(36),
    borderRadius: wp(18),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  slideTitle: {
    fontSize: wp(6),
    fontWeight: '700',
    color: colors.gray900,
    textAlign: 'center',
  },
  slideDesc: {
    fontSize: wp(3.8),
    color: colors.gray500,
    textAlign: 'center',
    lineHeight: hp(3),
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: wp(2),
    marginTop: hp(3),
  },
  dot: {
    height: wp(2),
    borderRadius: wp(1),
  },
  dotActive: {
    width: wp(6),
    backgroundColor: colors.primary,
  },
  dotInactive: {
    width: wp(2),
    backgroundColor: colors.gray300,
  },

  /* Footer */
  footer: {
    paddingHorizontal: wp(6),
    gap: hp(1.5),
  },
  primaryBtn: { width: '100%' },
  ghostBtn: { width: '100%' },
});
