import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';

const persona = {
  nombre: 'Angel Manuel Morales Villagrana',
  profesion: 'Desarrollador de Software',
  descripcion:
    'Soy un profesionista apasionado por la tecnología y el desarrollo de aplicaciones. Me gusta crear soluciones innovadoras.',
  correo: 'angeeelmorales123@gmail.com',
  ubicacion: 'Lerdo, Durango',
  github: 'https://github.com/jramesp20/MyProfolio',
};

const tecnologias = [
  'JavaScript',
  'TypeScript',
  'React',
  'React Native',
  'Expo',
  'Git y GitHub',
];

const habilidades = [
  'Desarrollo de aplicaciones móviles',
  'Desarrollo de interfaces',
  'Diseño de interfaces de usuario',
  'Organización y solución de problemas',
];

const proyectos = [
  {
    id: 1,
    nombre: 'Smart Notes',
    descripcion: 'Aplicación para crear y administrar notas.',
    tecnologias: 'React Native, TypeScript',
  },
  {
    id: 2,
    nombre: 'Plaza Click',
    descripcion: 'Plataforma digital para consultar productos.',
    tecnologias: 'React, JavaScript',
  },
  {
    id: 3,
    nombre: 'Control de Gastos',
    descripcion: 'Aplicación para administrar ingresos y gastos.',
    tecnologias: 'Expo, React Native',
  },
];

export default function App() {
  const abrirEnlace = async (url) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert('No se pudo abrir el enlace', 'Intenta nuevamente.');
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.headerEyebrow}>PORTAFOLIO DIGITAL</Text>
        <Text style={styles.headerTitle}>MI PORTAFOLIO</Text>
        <Text style={styles.headerSubtitle}>Portfolio Profesional</Text>
      </View>

      <View style={styles.profile}>
        <Image source={require('./assets/perfil.jpg')} style={styles.photo} />
        <Text style={styles.name}>{persona.nombre}</Text>
        <Text style={styles.profession}>{persona.profesion}</Text>
        <Text style={styles.description}>{persona.descripcion}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Información personal</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>✉</Text>
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoLabel}>Correo electrónico</Text>
            <Text style={styles.info}>{persona.correo}</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>⌖</Text>
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoLabel}>Ubicación</Text>
            <Text style={styles.info}>{persona.ubicacion}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Tecnologías y herramientas</Text>
        <Text style={styles.sectionDescription}>
          Tecnologías utilizadas en mis proyectos y prácticas de desarrollo.
        </Text>
        <View style={styles.tagContainer}>
          {tecnologias.map((tecnologia) => (
            <View key={tecnologia} style={styles.tag}>
              <Text style={styles.tagText}>{tecnologia}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Habilidades</Text>
        {habilidades.map((habilidad, index) => (
          <View key={habilidad} style={styles.skillRow}>
            <Text style={styles.skillBullet}>✓</Text>
            <Text style={styles.skillText}>{habilidad}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Mis proyectos</Text>
        {proyectos.map((proyecto) => (
          <View key={proyecto.id} style={styles.projectCard}>
            <View style={styles.projectNumber}>
              <Text style={styles.projectNumberText}>
                {String(proyecto.id).padStart(2, '0')}
              </Text>
            </View>
            <View style={styles.projectContent}>
              <Text style={styles.projectName}>{proyecto.nombre}</Text>
              <Text style={styles.projectDescription}>{proyecto.descripcion}</Text>
              <Text style={styles.technologies}>{proyecto.tecnologias}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Contacto</Text>
        <Text style={styles.contactDescription}>
          Si deseas comunicarte conmigo o conocer mi trabajo, puedes utilizar los siguientes medios.
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => abrirEnlace(`mailto:${persona.correo}`)}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Enviar correo</Text>
          <Text style={styles.buttonArrow}>→</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.githubButton]}
          onPress={() => abrirEnlace(persona.github)}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Ver repositorio en GitHub</Text>
          <Text style={styles.buttonArrow}>↗</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Mi Portfolio Profesional</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6FB' },
  content: { paddingHorizontal: 20, paddingTop: 28, paddingBottom: 36 },
  header: {
    backgroundColor: '#173B70', borderRadius: 22, paddingHorizontal: 22,
    paddingVertical: 28, marginBottom: 18,
  },
  headerEyebrow: {
    color: '#BBD4F5', fontSize: 11, fontWeight: '700', letterSpacing: 2, marginBottom: 8,
  },
  headerTitle: { color: '#FFFFFF', fontSize: 29, fontWeight: '800', letterSpacing: 0.5 },
  headerSubtitle: { color: '#DCE8F8', fontSize: 15, marginTop: 5 },
  profile: {
    backgroundColor: '#FFFFFF', borderRadius: 22, padding: 22, alignItems: 'center',
    marginBottom: 18, borderWidth: 1, borderColor: '#E7ECF4',
  },
  photo: {
    width: 108, height: 108, borderRadius: 54, borderWidth: 4,
    borderColor: '#E3ECFA', marginBottom: 14, backgroundColor: '#E8EEF8',
  },
  name: { color: '#172B4D', fontSize: 21, fontWeight: '800', textAlign: 'center' },
  profession: { color: '#2864B4', fontSize: 14, fontWeight: '700', marginTop: 5 },
  description: {
    color: '#667085', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 13,
  },
  section: {
    backgroundColor: '#FFFFFF', borderRadius: 22, padding: 20, marginBottom: 18,
    borderWidth: 1, borderColor: '#E7ECF4',
  },
  title: { color: '#172B4D', fontSize: 19, fontWeight: '800', marginBottom: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 9 },
  infoIcon: {
    width: 38, height: 38, textAlign: 'center', textAlignVertical: 'center',
    overflow: 'hidden', borderRadius: 12, backgroundColor: '#EAF1FC',
    color: '#2864B4', fontSize: 19, marginRight: 12,
  },
  infoTextWrap: { flex: 1 },
  infoLabel: { color: '#8A94A6', fontSize: 11, marginBottom: 3 },
  info: { color: '#344054', fontSize: 14 },
  sectionDescription: { color: '#667085', fontSize: 13, lineHeight: 19, marginTop: -7, marginBottom: 13 },
  tagContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  tag: {
    backgroundColor: '#EAF1FC', borderRadius: 12, paddingVertical: 8,
    paddingHorizontal: 12, marginRight: 8, marginBottom: 9,
  },
  tagText: { color: '#2864B4', fontSize: 12, fontWeight: '700' },
  skillRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 11 },
  skillBullet: { color: '#2864B4', fontSize: 16, fontWeight: '800', marginRight: 10 },
  skillText: { color: '#475467', fontSize: 14, flex: 1 },
  projectCard: {
    flexDirection: 'row', backgroundColor: '#F8FAFD', borderRadius: 16,
    padding: 14, marginBottom: 11, borderWidth: 1, borderColor: '#E8EDF5',
  },
  projectNumber: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: '#E5EEFC',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  projectNumberText: { color: '#2864B4', fontSize: 13, fontWeight: '800' },
  projectContent: { flex: 1 },
  projectName: { color: '#172B4D', fontSize: 16, fontWeight: '800', marginBottom: 5 },
  projectDescription: { color: '#667085', fontSize: 13, lineHeight: 19 },
  technologies: { color: '#2864B4', fontSize: 12, fontWeight: '700', marginTop: 9 },
  contactDescription: { color: '#667085', fontSize: 14, lineHeight: 20, marginBottom: 15 },
  button: {
    minHeight: 52, borderRadius: 14, backgroundColor: '#2864D7', flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, marginBottom: 10,
  },
  githubButton: { backgroundColor: '#173B70', marginBottom: 0 },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  buttonArrow: { color: '#FFFFFF', fontSize: 20, fontWeight: '700', marginLeft: 10 },
  footer: { alignItems: 'center', paddingVertical: 10 },
  footerText: { color: '#98A2B3', fontSize: 12 },
});
