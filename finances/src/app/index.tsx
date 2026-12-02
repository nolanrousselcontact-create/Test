import { Big, Body, Card, Label, Screen, Title } from '@/components/ui';
import { cycleLabel, daysLeftInCycle, getCycle } from '@/lib/cycle';
import { colors } from '@/theme';

export default function Accueil() {
  const cycle = getCycle();
  const jours = daysLeftInCycle();

  return (
    <Screen>
      <Title>Mes finances</Title>

      <Card>
        <Label>Cycle en cours</Label>
        <Big>{cycleLabel(cycle)}</Big>
        <Body>
          {jours} jour{jours > 1 ? 's' : ''} avant la paie du 20
        </Body>
      </Card>

      <Card style={{ borderColor: colors.epargne }}>
        <Label style={{ color: colors.epargne }}>Épargne du cycle</Label>
        <Body>Arrive à l'étape 3</Body>
      </Card>
      <Card style={{ borderColor: colors.obligatoire }}>
        <Label style={{ color: colors.obligatoire }}>Reste à vivre</Label>
        <Body>Arrive à l'étape 3</Body>
      </Card>
      <Card style={{ borderColor: colors.plaisir }}>
        <Label style={{ color: colors.plaisir }}>Budget Plaisir</Label>
        <Body>Arrive à l'étape 3</Body>
      </Card>
    </Screen>
  );
}
