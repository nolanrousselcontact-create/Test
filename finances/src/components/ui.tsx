/** Briques visuelles réutilisables (écran, carte, textes). Le style vient du thème. */
import { type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing } from '@/theme';

export function Screen({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
    </SafeAreaView>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Title({ children }: { children: ReactNode }) {
  return <Text style={styles.title}>{children}</Text>;
}

export function Label({ children, style }: { children: ReactNode; style?: TextStyle }) {
  return <Text style={[styles.label, style]}>{children}</Text>;
}

export function Big({ children, color = colors.text }: { children: ReactNode; color?: string }) {
  return <Text style={[styles.big, { color }]}>{children}</Text>;
}

export function Body({ children, style }: { children: ReactNode; style?: TextStyle }) {
  return <Text style={[styles.body, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, gap: spacing.md, paddingBottom: spacing.xl * 3 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: { color: colors.text, fontSize: fonts.size.xl, fontWeight: fonts.weight.black, marginTop: spacing.sm },
  label: {
    color: colors.textSecondary,
    fontSize: fonts.size.sm,
    fontWeight: fonts.weight.bold,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  big: { fontSize: fonts.size.xxl, fontWeight: fonts.weight.black },
  body: { color: colors.textSecondary, fontSize: fonts.size.md },
});
