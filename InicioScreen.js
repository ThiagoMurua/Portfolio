import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import ActionButton from '../components/ActionButton';
import { profile, contact, interests } from '../data';
import { colors, radius, spacing, shadow } from '../theme';

export default function InicioScreen({ onGoTo }) {
  const { width } = useWindowDimensions();
  const isSmall = width < 380;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* ---------- HERO ---------- */}
      <LinearGradient
        colors={['#1D4ED8', '#3B82F6', '#60A5FA']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.hero, shadow.glow]}
      >
        <View style={styles.heroBadge}>
          <Ionicons name="sparkles" size={12} color="#fff" />
          <Text style={styles.heroBadgeText}>Disponible para trabajar</Text>
        </View>

        {/* Foto de perfil (obligatoria) */}
        <View style={styles.photoWrap}>
          <View style={styles.photoRing}>
            <Image source={profile.photo} style={styles.photo} resizeMode="cover" />
          </View>
          <View style={styles.onlineDot} />
        </View>

        <Text style={[styles.name, isSmall && { fontSize: 26 }]}>{profile.name}</Text>
        <Text style={styles.role}>{profile.role}</Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="location" size={13} color="#E0ECFF" />
            <Text style={styles.metaText}>
              {profile.city}, {profile.province}
            </Text>
          </View>
          <View style={styles.metaDivider} />
          <View style={styles.metaItem}>
            <Ionicons name="calendar" size={13} color="#E0ECFF" />
            <Text style={styles.metaText}>{profile.age} años</Text>
          </View>
        </View>
      </LinearGradient>

      {/* ---------- FRASE / PRESENTACIÓN ---------- */}
      <Card icon="chatbubble-ellipses" title="Un poco sobre mí">
        <Text style={styles.quote}>“{profile.tagline}”</Text>
      </Card>

      {/* ---------- INTERESES ---------- */}
      <SectionTitle title="Mis pasiones" subtitle="Lo que me mueve todos los días" />
      <View style={styles.interestGrid}>
        {interests.map((it) => (
          <View key={it.id} style={styles.interestCard}>
            <View style={styles.interestIcon}>
              <Ionicons name={it.icon} size={20} color={colors.accent} />
            </View>
            <Text style={styles.interestTitle}>{it.title}</Text>
            <Text style={styles.interestText}>{it.text}</Text>
          </View>
        ))}
      </View>

      {/* ---------- DATOS RÁPIDOS ---------- */}
      <SectionTitle title="Datos rápidos" />
      <Card>
        <QuickRow icon="person" label="Edad" value={`${profile.age} años`} />
        <QuickRow icon="location" label="Ubicación" value={profile.location} />
        <QuickRow icon="school" label="Estudios" value="Escuela Técnica N°2 — Secundario" />
        <QuickRow icon="mail" label="Email" value={contact.email} last />
      </Card>

      {/* ---------- CTA ---------- */}
      <Card icon="flash" iconColor={colors.accent} title="¿Trabajamos juntos?">
        <Text style={styles.ctaText}>
          Si querés contactarme o ver más de mi trabajo, elegí una opción:
        </Text>
        <View style={styles.ctaGrid}>
          <ActionButton
            label="Escribime"
            icon="mail"
            onPressUrl={`mailto:${contact.email}`}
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
          label="Ver mis habilidades"
          icon="arrow-forward"
          variant="ghost"
          onPress={() => onGoTo && onGoTo('Habilidades')}
          style={{ marginTop: spacing.sm }}
        />
      </Card>

      <Text style={styles.footer}>Portafolio hecho en React Native · {profile.name}</Text>
    </ScrollView>
  );
}

function QuickRow({ icon, label, value, last }) {
  return (
    <View style={[styles.quickRow, !last && styles.quickRowBorder]}>
      <View style={styles.quickIcon}>
        <Ionicons name={icon} size={15} color={colors.primary} />
      </View>
      <Text style={styles.quickLabel}>{label}</Text>
      <Text style={styles.quickValue} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: 40 },

  hero: {
    borderRadius: radius.xl,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: radius.full,
    marginBottom: spacing.md,
  },
  heroBadgeText: { color: '#fff', fontSize: 11.5, fontWeight: '700', marginLeft: 6 },

  photoWrap: { marginBottom: spacing.sm + 4 },
  photoRing: {
    width: 124,
    height: 124,
    borderRadius: 62,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.85)',
    padding: 4,
    backgroundColor: '#fff',
    ...shadow.card,
  },
  photo: {
    width: '100%',
    height: '100%',
    borderRadius: 56,
    backgroundColor: '#CBD5E1',
  },
  onlineDot: {
    position: 'absolute',
    right: 6,
    bottom: 6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.success,
    borderWidth: 3,
    borderColor: '#3B82F6',
  },

  name: { color: '#fff', fontSize: 30, fontWeight: '900', letterSpacing: -0.5, textAlign: 'center' },
  role: { color: '#DCE9FF', fontSize: 14, fontWeight: '600', marginTop: 4, textAlign: 'center' },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm + 4,
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  metaItem: { flexDirection: 'row', alignItems: 'center' },
  metaText: { color: '#EAF2FF', fontSize: 12.5, fontWeight: '600', marginLeft: 5 },
  metaDivider: {
    width: 1,
    height: 14,
    backgroundColor: 'rgba(255,255,255,0.35)',
    marginHorizontal: 12,
  },

  quote: { color: '#CBD5E1', fontSize: 14.5, lineHeight: 23, fontStyle: 'italic' },

  interestGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.sm },
  interestCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    width: '48%',
    marginRight: '4%',
    marginBottom: spacing.md,
  },
  interestIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: 'rgba(245,158,11,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  interestTitle: { color: colors.text, fontSize: 14.5, fontWeight: '800', marginBottom: 4 },
  interestText: { color: colors.textMuted, fontSize: 12, lineHeight: 17 },

  quickRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 11 },
  quickRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  quickIcon: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    backgroundColor: 'rgba(59,130,246,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  quickLabel: { color: colors.textDim, fontSize: 12.5, fontWeight: '700', width: 78 },
  quickValue: { color: colors.text, fontSize: 13.5, flex: 1, textAlign: 'right', fontWeight: '600' },

  ctaText: { color: colors.textMuted, fontSize: 13.5, lineHeight: 20, marginBottom: spacing.sm + 4 },
  ctaGrid: { flexDirection: 'row', gap: spacing.sm },

  footer: {
    color: colors.textDim,
    fontSize: 11.5,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
