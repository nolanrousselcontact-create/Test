import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { getCycle, daysLeftInCycle } from './src/lib/cycle';
import { colors, fonts, radius, spacing } from './src/theme/theme';

const fmt = (d: Date) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });

export default function App() {
  const cycle = getCycle();
  const daysLeft = daysLeftInCycle();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Cycle en cours</Text>
      <Text style={styles.title}>
        {fmt(cycle.start)} → {fmt(cycle.end)}
      </Text>

      <View style={styles.card}>
        <Text style={styles.hero}>{daysLeft}</Text>
        <Text style={styles.label}>jour{daysLeft > 1 ? 's' : ''} avant la paie du 20</Text>
      </View>

      <View style={styles.row}>
        <View style={[styles.dot, { backgroundColor: colors.epargne }]} />
        <View style={[styles.dot, { backgroundColor: colors.obligatoire }]} />
        <View style={[styles.dot, { backgroundColor: colors.plaisir }]} />
      </View>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  label: { color: colors.textMuted, fontSize: fonts.sizes.body },
  title: { color: colors.text, fontSize: fonts.sizes.title, fontWeight: fonts.weights.medium },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    alignSelf: 'stretch',
    borderWidth: 1,
    borderColor: colors.border,
  },
  hero: { color: colors.text, fontSize: fonts.sizes.hero, fontWeight: fonts.weights.bold },
  row: { flexDirection: 'row', gap: spacing.sm },
  dot: { width: 14, height: 14, borderRadius: radius.pill },
});
