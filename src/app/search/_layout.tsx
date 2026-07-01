import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function SearchLayout() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  return (
    <Stack
      screenOptions={{
        headerShown: true,
        contentStyle: {
          backgroundColor: colors.background,
        },
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text,
      }}>
      <Stack.Screen
        name="index"
        options={{
          title: 'Search'
        }}
      />
      <Stack.Screen
        name="detail"
        options={{
          title: 'Detail',
        }}
      />
    </Stack>
  );
}


export const MenuStyling = () => {

    return { menuIcon: {
            color: '#000',
            marginRight:  0,
            paddingHorizontal: 5
        },
        pressed: {
            opacity: 0.25,
        }}
}

const styles = MenuStyling();