import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import Chip from '../components/Chip';
import ActionButton from '../components/ActionButton';
import { education, profile, contact } from '../data';
import { colors, radius, spacing } from '../theme';

export default function EstudiosScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.banner}>
        <View style={styles.bannerIcon}>
          <Ionicons name="school" size={24} color="#fff" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.bannerTitle}>Formación académica</Text>
          <Text style={styles.bannerSub}>
            {profile.name} · {profile.city}, {profile.province}
          </Text>
        </View>
      </View>

      <SectionTitle title="Educación" subtitle="Títulos y cursado" />

      {education.map((item, idx) => (
        <Card key={item.id} icon={item.icon} title={item.title}>
          <View style={styles.headRow}>
            <View style={styles.levelTag}>
              <Text style={styles.levelText}>{item.level}</Text>
            </View>
            <View style={styles.periodTag}>
              <Ionicons name="time-outline" size={12} color={colors.textMuted} />
              <Text style={styles.periodText}>{item.period}</Text>
            </View>
          </View>

          <Text style={styles.desc}>{item.description}</Text>

          <View style={styles.divider} />

          <Text style={styles.subLabel}>Aspectos destacados</Text>
          {item.highlights.map((h) => (
            <View key={h} style={styles.bulletRow}>
              <Ionicons name="checkmark-circle" size={15} color={colors.success} />
              <Text style={styles.bulletText}>{h}</Text>
            </View>
          ))}

          {idx === education.length - 1 ? (
            <ActionButton
              label="Solicitar mi CV completo"
              icon="document-download"
              variant="ghost"
              onPressUrl={`mailto:${contact.email}?subject=Solicitud%20de%20CV%20-%20${encodeURIComponent(profile.name)}`}
              style={{ marginTop: spacing.sm }}
            />
          ) : null}
        </Card>
      ))}

      <SectionTitle title="Enfoque" subtitle="Lo que sigo aprendiendo" />
      <Card>
        <View style={styles.chipWrap}>
          <Chip label="Barbería profesional" icon="cut" color={colors.accent} />
          <Chip label="DJ y producción musical" icon="musical-notes" color={colors.accent} />
          <Chip label="Trading y bolsa" icon="stats-chart" color={colors.accent} />
          <Chip label="Finanzas personales" icon="cash-outline" color={colors.accent} />
          <Chip label="Tecnología" icon="code-slash" color={colors.primary} />
          <Chip label="Inglés técnico" icon="language" color={colors.primary} />
        </View>
        <Text style={styles.note}>
          Siempre buscando aprender cosas nuevas, desarrollar habilidades y encontrar
          oportunidades para crecer.
        </Text>
      </Card>

      <Text style={styles.footer}>Sección 2 de 4 · Estudios</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: 40 },

  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardAlt,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  bannerIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm + 6,
  },
  bannerTitle: { color: colors.text, fontSize: 16.5, fontWeight: '800' },
  bannerSub: { color: colors.textMuted, fontSize: 12.5, marginTop: 3 },

  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  levelTag: {
    backgroundColor: 'rgba(59,130,246,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(59,130,246,0.4)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.full,
    marginRight: spacing.sm,
    flexShrink: 1,
  },
  levelText: { color: '#93C5FD', fontSize: 11.5, fontWeight: '800' },
  periodTag: { flexDirection: 'row', alignItems: 'center' },
  periodText: { color: colors.textMuted, fontSize: 11.5, marginLeft: 4, fontWeight: '600' },

  desc: { color: '#CBD5E1', fontSize: 13.5, lineHeight: 21 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm + 4 },

  subLabel: {
    color: colors.textDim,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  bulletText: { color: colors.text, fontSize: 13.5, marginLeft: 9, flex: 1, lineHeight: 19 },

  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.sm },
  note: { color: colors.textMuted, fontSize: 13, lineHeight: 20, fontStyle: 'italic' },

  footer: {
    color: colors.textDim,
    fontSize: 11.5,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
