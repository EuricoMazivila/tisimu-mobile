import React, { useState } from 'react'
import { Alert, Linking, ScrollView, StyleSheet, Text, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import Constants from 'expo-constants'
import { useRouter } from 'expo-router'
import AppHeader from '../../src/ui/AppHeader'
import ChoiceSheet from '../../src/ui/ChoiceSheet'
import SettingsItem from '../../src/ui/SettingsItem'
import { Logo } from '../../src/ui/art'
import { useColors, useTheme } from '../../src/hooks/useTheme'
import { useAppDispatch, useAppSelector } from '../../src/store/hooks'
import { setFontSize, setThemeMode } from '../../src/store/slices/settingsSlice'
import { FONT_SIZES, fontSizeLabel, fonts } from '../../src/theme'

const WHATSAPP_NUMBER = '258840340634'
const WHATSAPP_MESSAGE = 'Olá! Escrevo sobre a aplicação Tisimu.'

async function openWhatsApp() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  try {
    await Linking.openURL(url)
  } catch {
    Alert.alert('WhatsApp', 'Não foi possível abrir o WhatsApp. Contacte-nos pelo número +258 84 034 0634.')
  }
}

export default function SettingsScreen() {
  const c = useColors()
  const { isDark } = useTheme()
  const dispatch = useAppDispatch()
  const fontSize = useAppSelector((s) => s.settings.fontSize)
  const router = useRouter()
  const [sizeOpen, setSizeOpen] = useState(false)
  const version = Constants.expoConfig?.version ?? '1.0.0'

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <AppHeader title="Definições" />
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <SettingsItem icon="moon" label="Modo escuro" switchValue={isDark} onSwitch={(v) => dispatch(setThemeMode(v ? 'dark' : 'light'))} />
        <SettingsItem icon="text" label="Tamanho da letra" value={fontSizeLabel(fontSize)} onPress={() => setSizeOpen(true)} />
        <SettingsItem
          icon="globe-outline" label="Idioma" value="Português"
          onPress={() => Alert.alert('Idioma', 'Por agora a aplicação está disponível apenas em português.')}
        />
        <SettingsItem icon="information-circle" label="Sobre a aplicação" onPress={() => router.push('/about')} />
        <SettingsItem icon="help-circle" label="Ajuda" onPress={() => router.push('/help')} />
        <SettingsItem icon="logo-whatsapp" iconColor="#25D366" label="Contactar via WhatsApp" onPress={openWhatsApp} />

        <LinearGradient colors={[c.tint, c.surface]} style={s.footer}>
          <Logo width={96} color={c.primary} />
          <Text style={[s.name, { color: c.text, fontFamily: fonts.serif }]}>Tisimu</Text>
          <Text style={[s.tag, { color: c.muted, fontFamily: fonts.serif }]}>Hinário Digital Cristão</Text>
          <Text style={[s.ver, { color: c.muted }]}>v{version}</Text>
        </LinearGradient>
      </ScrollView>

      <ChoiceSheet
        visible={sizeOpen} title="Tamanho da letra" value={fontSize}
        options={FONT_SIZES} onSelect={(n) => dispatch(setFontSize(n))} onClose={() => setSizeOpen(false)}
        footer={<Text style={{ color: c.text, fontSize, lineHeight: fontSize * 1.5, paddingVertical: 14 }}>Louvai ao Senhor com cânticos.</Text>}
      />
    </View>
  )
}

const s = StyleSheet.create({
  footer: { alignItems: 'center', margin: 20, padding: 24, borderRadius: 22, gap: 4 },
  name: { fontSize: 24, fontWeight: '700', marginTop: 8 },
  tag: { fontSize: 16, fontStyle: 'italic' },
  ver: { fontSize: 14, marginTop: 6 },
})
