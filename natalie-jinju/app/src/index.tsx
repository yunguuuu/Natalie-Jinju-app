import { Image, ScrollView, StyleSheet, Text } from 'react-native';

export default function TabOneScreen() {
  return (
    <ScrollView contentContainerStyle={{alignItems: 'center'}}
    style={{flex: 1}}>
      <Image style={styles.banner}
      source={require('./assets/images/banner.jpg')}
      />
      <Text style={styles.title}>
        Sobre a Artista
      </Text>
      <Text style={{textAlign: 'center', marginBottom: 5}}>
        A compositora e cantora coreano americana Natalie Jinju nascida dia 16 de Setembro de 2006, começou sua carreira artística durante o ensino médio e deu uma atenção maior quando começou a estudar na Universidade do Sul da Califórnia Thornton School of Music.
      </Text>
      <Text style={styles.title}>
        Primeiro Álbum:
      </Text>
      <Text style={{textAlign: 'center', marginBottom: 5}}>
        Seu primeiro álbum foi lançado em 2024, reutilizando algumas músicas de singles antigos e outras novas; se chama Last September.
      </Text>

      <Text style={styles.title}>
        Inspirações:
      </Text>

      <Text style={{textAlign: 'center', marginBottom: 5}}>
        A artista é bastante inspirada pelo pop county e o jazz, sendo muito habilidosa no piano em suas músicas.
        Natalie também já fez diversos covers de Laufey, demonstrando admiração pela cantora.
      </Text>

      <Image style={styles.banner}
      source={require('./assets/images/Artista.jpg')}/>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    textAlign: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },
  banner: {
    height: 200,
    width: '100%',
    resizeMode: 'contain'
  }
});
