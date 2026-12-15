import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Linking,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Card from '../components/Card';
import SectionTitle from '../components/SectionTitle';
import ActionButton from '../components/ActionButton';
import { contact, profile, socialLinks } from '../data';
import { downloadCV } from '../utils/downloadCV';
import { colors, radius, spacing, shadow } from '../theme';

export default function ContactoScreen() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const sendMessage = () => {
    if (!name.trim() || !message.trim()) {
      Alert.alert('Campos incompletos', 'Completá tu nombre y el mensaje antes de enviar.');
      return;
    }
    const subject = encodeURIComponent(`Mensaje de ${name.trim()} — Portafolio`);
    const body = encodeURIComponent(`${message.trim()}\n\n—\n${name.trim()}`);
    const url = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    Linking.openURL(url).catch(() =>
      Alert.alert('No se pudo abrir el correo', 'Escribime directamente a: ' + contact.email)
    );
  };

  const openWhatsApp = () => {
    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
      `¡Hola ${profile.firstName}! Te escribo desde tu portafolio.`
    )}`;
    Linking.openURL(url).catch(() =>
      Alert.alert('No se pudo abrir WhatsApp', contact.phoneDisplay)
    );
  };

  const copyToClipboard = async (text, what) => {
    try {
      const Clipboard = require('expo-clipboard');
      await Clipboard.setStringAsync(text);
      Alert.alert('Copiado', `${what} copiado al portapapeles.`);
    } catch (_e) {
      Alert.alert(what, text);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabecera */}
      <LinearGradient
        colors={['#1D4ED8', '#3B82F6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.hero, shadow.glow]}
      >
        <View style={styles.heroIcon}>
          <Ionicons name="paper-plane" size={26} color="#fff" />
        </View>
        <Text style={styles.heroTitle}>Contacto</Text>
        <Text style={styles.heroSub}>
          {profile.name} · {profile.location}
        </Text>
        <Text style={styles.heroText}>
          ¿Tenés una propuesta, querés un corte o buscás un DJ? Escribime.
        </Text>
      </LinearGradient>

      {/* Canales directos */}
      <SectionTitle title="Canales directos" subtitle="Tocá cualquiera para abrirlo" />
      <Card>
        <ChannelRow
          icon="mail"
          color={colors.primary}
          label="Email"
          value={contact.email}
          onPress={() => Linking.openURL(`mailto:${contact.email}`)}
          onLongPress={() => copyToClipboard(contact.email, 'Email')}
        />
        <ChannelRow
          icon="call"
          color={colors.success}
          label="Teléfono"
          value={contact.phoneDisplay}
          onPress={() => Linking.openURL(`tel:${contact.phone}`)}
          onLongPress={() => copyToClipboard(contact.phone, 'Teléfono')}
        />
        <ChannelRow
          logo
          icon="logo-instagram"
          color="#E1306C"
          label="Instagram"
          value={`@${contact.instagram}`}
          onPress={() => Linking.openURL(contact.instagramUrl)}
          onLongPress={() => copyToClipboard(contact.instagramUrl, 'Instagram')}
          last
        />
      </Card>

      {/* Acciones rápidas */}
      <View style={styles.actionRow}>
        <ActionButton
          label="WhatsApp"
          icon="logo-whatsapp"
          variant="accent"
          onPress={openWhatsApp}
          style={{ flex: 1 }}
        />
        <ActionButton
          label="Llamar ahora"
          icon="call"
          variant="ghost"
          onPressUrl={`tel:${contact.phone}`}
          style={{ flex: 1 }}
        />
      </View>

      {/* Descargar CV */}
      <SectionTitle title="Currículum" subtitle="Descarga mi CV con un toque" />
      <Card icon="document-text" iconColor={colors.accent} title="CV — Thiago Murúa">
        <Text style={styles.cvText}>
          Incluye perfil, formación académica, habilidades técnicas y blandas,
          intereses y datos de contacto.
        </Text>
        <ActionButton
          label="Descargar CV"
          icon="download"
          variant="accent"
          onPress={downloadCV}
          style={{ marginTop: spacing.sm + 4 }}
        />
        <Text style={styles.hint}>
          Se descarga un archivo HTML que podés abrir e imprimir como PDF desde
          cualquier navegador.
        </Text>
      </Card>

      {/* Formulario */}
      <SectionTitle title="Envíame un mensaje" subtitle="Se abre en tu app de correo" />
      <Card icon="create" title="Nuevo mensaje">
        <Text style={styles.label}>Tu nombre</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Ej: Juan Pérez"
          placeholderTextColor={colors.textDim}
        />

        <Text style={styles.label}>Mensaje</Text>
        <TextInput
          style={[styles.input, styles.textarea]}
          value={message}
          onChangeText={setMessage}
          placeholder="Contame qué necesitás..."
          placeholderTextColor={colors.textDim}
          multiline
          textAlignVertical="top"
        />

        <ActionButton label="Enviar mensaje" icon="send" onPress={sendMessage} />
        <Text style={styles.hint}>
          Se abrirá tu aplicación de correo con el mensaje listo para enviar a {contact.email}.
        </Text>
      </Card>

      {/* Redes */}
      <SectionTitle title="Redes sociales" />
      <View style={styles.socialWrap}>
        {socialLinks.map((s) => (
          <TouchableOpacity
            key={s.id}
            activeOpacity={0.85}
            style={styles.socialBtn}
            onPress={() => Linking.openURL(s.url)}
          >
            <View style={styles.socialIcon}>
              <Ionicons name={s.icon} size={20} color={colors.primary} />
            </View>
            <Text style={styles.socialLabel}>{s.label}</Text>
            <Text style={styles.socialValue} numberOfLines={1}>
              {s.value}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.ubicacion}>
        <Ionicons name="location" size={16} color={colors.accent} />
        <Text style={styles.ubicacionText}>{profile.location}</Text>
      </View>

      <Text style={styles.footer}>Sección 4 de 4 · Contacto</Text>
    </ScrollView>
  );
}

function ChannelRow({ icon, color, label, value, onPress, onLongPress, last, logo }) {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      onLongPress={onLongPress}
      style={[styles.channel, !last && styles.channelBorder]}
    >
      <View style={[styles.channelIcon, { backgroundColor: color + '1F', borderColor: color + '4D' }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.channelLabel}>{label}</Text>
        <Text style={styles.channelValue} numberOfLines={1}>
          {value}
        </Text>
      </View>
      <Ionicons name="open-outline" size={16} color={colors.textDim} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md, paddingBottom: 40 },

  hero: {
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm + 4,
  },
  heroTitle: { color: '#fff', fontSize: 24, fontWeight: '900' },
  heroSub: { color: '#DCE9FF', fontSize: 12.5, marginTop: 4, fontWeight: '600' },
  heroText: {
    color: '#EAF2FF',
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: spacing.sm + 4,
  },

  channel: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13 },
  channelBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  channelIcon: {
    width: 38,
    height: 38,
    borderRadius: radius.sm + 2,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm + 4,
  },
  channelLabel: { color: colors.textDim, fontSize: 11.5, fontWeight: '800', letterSpacing: 0.6 },
  channelValue: { color: colors.text, fontSize: 14, fontWeight: '600', marginTop: 2 },

  actionRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },

  label: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
    marginTop: spacing.sm,
  },
  input: {
    backgroundColor: colors.bgSoft,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.text,
    fontSize: 14,
  },
  textarea: { height: 110, paddingTop: 12 },
  hint: {
    color: colors.textDim,
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  cvText: { color: '#CBD5E1', fontSize: 13.5, lineHeight: 21 },

  socialWrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.sm },
  socialBtn: {
    width: '48%',
    marginRight: '4%',
    marginBottom: spacing.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'flex-start',
  },
  socialIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: 'rgba(59,130,246,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(59,130,246,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },
  socialLabel: { color: colors.text, fontSize: 14, fontWeight: '800' },
  socialValue: { color: colors.textMuted, fontSize: 12, marginTop: 3 },

  ubicacion: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(245,158,11,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.3)',
    borderRadius: radius.md,
    paddingVertical: 12,
    marginTop: spacing.sm,
  },
  ubicacionText: { color: colors.accentSoft, fontSize: 13, fontWeight: '700', marginLeft: 8 },

  footer: {
    color: colors.textDim,
    fontSize: 11.5,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
