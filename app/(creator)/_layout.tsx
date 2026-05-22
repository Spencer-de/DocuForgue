import { Stack } from 'expo-router';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

export default function CreatorLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="pdf" />
      <Stack.Screen name="docx" />
      <Stack.Screen name="xlsx" />
      <Stack.Screen name="pptx" />
      <Stack.Screen name="txt" />
    </Stack>
  );
}
