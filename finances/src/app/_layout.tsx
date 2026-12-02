import { DarkTheme, ThemeProvider } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { StatusBar } from 'expo-status-bar';

import { colors } from '@/theme';

// Thème de navigation sombre, construit à partir de notre fichier de thème
const navTheme = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colors.background, card: colors.card, text: colors.text, primary: colors.accent },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={navTheme}>
      <StatusBar style="light" />
      <NativeTabs
        backgroundColor={colors.card}
        indicatorColor={colors.cardElevated}
        iconColor={{ default: colors.textMuted, selected: colors.text }}
        labelStyle={{ default: { color: colors.textMuted }, selected: { color: colors.text } }}>
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Label>Accueil</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon md="home" sf="house.fill" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="ajouter">
          <NativeTabs.Trigger.Label>Ajouter</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon md="add_circle" sf="plus.circle.fill" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="budgets">
          <NativeTabs.Trigger.Label>Budgets</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon md="account_balance_wallet" sf="wallet.pass.fill" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="reglages">
          <NativeTabs.Trigger.Label>Réglages</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon md="settings" sf="gearshape.fill" />
        </NativeTabs.Trigger>
      </NativeTabs>
    </ThemeProvider>
  );
}
