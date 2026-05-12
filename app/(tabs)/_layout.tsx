import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, View, Text, Pressable } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import Ionicons from '@expo/vector-icons/Ionicons';
import { C, Spacing } from '@/constants/theme';

type TabRoute = 'index' | 'explore';

const TAB_CONFIG: Record<TabRoute, { icon: keyof typeof Ionicons.glyphMap; iconActive: keyof typeof Ionicons.glyphMap; label: string }> = {
  index: { icon: 'play-circle-outline', iconActive: 'play-circle', label: 'Play' },
  explore: { icon: 'stats-chart-outline', iconActive: 'stats-chart', label: 'Stats' },
};

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {state.routes.map((route, i) => {
        const focused = state.index === i;
        const cfg = TAB_CONFIG[route.name as TabRoute] ?? { icon: 'ellipse-outline', iconActive: 'ellipse', label: route.name };

        const onPress = () => {
          if (!focused) {
            if (Platform.OS === 'ios') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={[styles.tab, focused && styles.tabActive]}
            accessibilityRole="tab"
            accessibilityLabel={cfg.label}
          >
            <Ionicons
              name={focused ? cfg.iconActive : cfg.icon}
              size={24}
              color={focused ? C.onPrimaryContainer : C.onSurfaceVariant}
            />
            <Text style={[styles.label, { color: focused ? C.onPrimaryContainer : C.onSurfaceVariant }]}>
              {cfg.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs tabBar={(props) => <CustomTabBar {...props} />}>
      <Tabs.Screen name="index" options={{ headerShown: false }} />
      <Tabs.Screen name="explore" options={{ headerShown: false }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: C.surface,
    borderTopWidth: 1,
    borderTopColor: C.outlineVariant,
    paddingTop: Spacing.xs,
    paddingHorizontal: Spacing.xl,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xs,
    gap: 2,
  },
  tabActive: {
    backgroundColor: C.primaryContainer,
    borderRadius: 9999,
    paddingVertical: Spacing.sm,
  },
  label: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
  },
});
