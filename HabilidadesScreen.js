import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import SkillBar from '../components/SkillBar';
import ActionButton from '../components/ActionButton';
import { skills, contact, profile } from '../data';
import { colors, radius, spacing } from '../theme';

const TABS = [
  { id: 'tecnicas', label: 'Técnicas', icon: 'construct' },
  { id: 'blandas', label: 'Blandas', icon: 'people' },
];

export default function HabilidadesScreen({ onGoTo }) {
  const [tab, setTab] = useState('tecnicas');

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.h1}>Habilidades</Text>
        <Text style={styles.h2}>Lo que sé hacer y cómo me muevo</Text>
      </View>

      {/* Sub-pestañas */}
      <View style={styles.segment}>
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <TouchableOpacity
              key={t.id}
              activeOpacity={0.85}
              onPress={() => setTab(t.id)}
              style={[styles.segmentBtn, active && styles.segmentBtnActive]}
            >
              <Ionicons
                name={t.icon}
                size={15}
                color={active ? '#fff' : colors.textMuted}
                style={{ marginRight: 7 }}
              />
              <Text style={[styles.segmentText, active && styles.segmentTextActive]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {tab === 'tecnicas' ? (
        <>
          <Card icon="construct" title="Habilidades técnicas">
            {skills.technical.map((s) => (
              <SkillBar key={s.id} label={s.label} level={s.level} />
            ))}
          </Card>

          <SectionTitle title="Qué hago en la práctica" />
          <View style={styles.grid}>
            <MiniCard icon="cut" color={colors.accent} title="Barbería" text="Cortes, estilo y atención al cliente." />
            <MiniCard icon="musical-notes" color={colors.accent} title="DJ" text="Mezclas y puesta en escena musical." />
            <MiniCard icon="stats-chart" color={colors.success} title="Trading" text="Bolsa, mercados y análisis." />
            <MiniCard icon="cash-outline" color={colors.success} title="Finanzas" text="Gestión y búsqueda de oportunidades." />
          </View>
        </>
      ) : (
        <>
          <Card icon="people" title="Habilidades blandas">
            <View style={styles.softWrap}>
              {skills.soft.map((s) => (
                <View key={s.id} style={styles.softChip}>
                  <Ionicons name={s.icon} size={14} color={colors.primary} style={{ marginRight: 7 }} />
                  <Text style={styles.softText}>{s.label}</Text>
                </View>
              ))}
            </View>
          </Card>

          <Card icon="trending-up" iconColor={colors.accent} title="Mi forma de ser">
            <Text style={styles.paragraph}>
              Disfruto aprender cosas nuevas y desarrollar habilidades. Me gusta enfrentarme
              a retos, tanto en la barbería como en la música o en el mercado financiero.
            </Text>
            <Text style={[styles.paragraph, { marginTop: 10 }]}>
              Siempre buscando encontrar oportunidades para crecer, tanto personales como
              profesionales.
            </Text>
          </Card>
        </>
      )}

      <Card icon="mail" title="¿Necesitás a alguien así?">
        <Text style={styles.paragraph}>
          Si querés hablar conmigo o proponerme una oportunidad, escribime.
        </Text>
        <View style={styles.btnRow}>
          <ActionButton
            label="Enviar email"
            icon="mail"
            onPressUrl={`mailto:${contact.email}?subject=Oportunidad%20laboral%20-%20${encodeURIComponent(profile.name)}`}
            style={{ flex: 1, minWidth: 140 }}
          />
          <ActionButton
            label="Instagram"
            icon="logo-instagram"
            variant="accent"
            onPressUrl={contact.instagramUrl}
            style={{ flex: 1, minWidth: 140 }}
          />
        </View>
        <ActionButton
          label="Ir a Contacto"
          icon="arrow-forward"
          variant="ghost"
          onPress={() => onGoTo && onGoTo('Contacto')}
          style={{ marginTop: spacing.sm }}
        />
      </Card>

      <Text style={styles.footer}>Sección 3 de 4 · Habilidades</Text>
    </ScrollView>
  );
}

function MiniCard({ icon, color, title, text }) {
  return (
    <View style={styles.mini}>
      <View style={[styles.miniIcon, { backgroundColor: color + '1F', borderColor: color + '4D' }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>
      <Text style={styles.miniTitle}>{title}</Text>
      <Text style={styles.miniText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: 40 },

  header: { marginBottom: spacing.md },
  h1: { color: colors.text, fontSize: 26, fontWeight: '900', letterSpacing: -0.5 },
  h2: { color: colors.textMuted, fontSize: 13.5, marginTop: 4 },

  segment: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 4,
    marginBottom: spacing.md,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: radius.sm + 2,
  },
  segmentBtnActive: { backgroundColor: colors.primary },
  segmentText: { color: colors.textMuted, fontSize: 13.5, fontWeight: '700' },
  segmentTextActive: { color: '#fff' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.sm },
  mini: {
    width: '48%',
    marginRight: '4%',
    marginBottom: spacing.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  miniIcon: {
    width: 38,
    height: 38,
    borderRadius: radius.sm + 2,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },
  miniTitle: { color: colors.text, fontSize: 14, fontWeight: '800', marginBottom: 4 },
  miniText: { color: colors.textMuted, fontSize: 12, lineHeight: 17 },

  softWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  softChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59,130,246,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(59,130,246,0.32)',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: radius.full,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
    maxWidth: '100%',
  },
  softText: { color: '#BFDBFE', fontSize: 13, fontWeight: '700', flexShrink: 1 },

  paragraph: { color: '#CBD5E1', fontSize: 13.5, lineHeight: 21 },
  btnRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm + 4 },

  footer: {
    color: colors.textDim,
    fontSize: 11.5,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
