import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Album() {
    return (
        <ScrollView contentContainerStyle={{alignItems: 'center'}}
    style={{flex: 1}}>
            <Text style={styles.title}>
                Álbum
            </Text>
            <Image
            style={styles.album}
            source={require('./assets/images/lastSeptember.jpg')}
            />
            <TouchableOpacity onPress={() => Linking.openURL('https://music.youtube.com/playlist?list=OLAK5uy_lqierGjKVBQSr2cuhU8Q2vDhQX6r1nO2E')}>
                <Text style={{ color: 'blue', marginBottom: 10}}>Ouça Agora! Last September</Text>
            </TouchableOpacity>
            <Text style={styles.title}>
                EP
            </Text>

            <Image
            style={styles.album}
            source={require('./assets/images/nobodyCares.jpg')}
            />
            <TouchableOpacity onPress={() => Linking.openURL('https://music.youtube.com/playlist?list=OLAK5uy_mabjbaNIHf-rniOlcHHQGl1jYHb2jNPYk')}>
                <Text style={{ color: 'blue', marginBottom: 10}}>Ouça Agora! Nobody Cares</Text>
            </TouchableOpacity>

            <Text style={styles.title}>
                Singles Principais
            </Text>
            <Image
            style={styles.album}
            source={require('./assets/images/velvetBow.jpg')}
            />
            <TouchableOpacity onPress={() => Linking.openURL('https://music.youtube.com/playlist?list=OLAK5uy_miwJpd43INY7SjVh2CusyzmclBrLgIn10')}>
                <Text style={{ color: 'blue', marginBottom: 10}}>Ouça Agora! Velvet Bow</Text>
            </TouchableOpacity>
            <Image
            style={styles.album}
            source={require('./assets/images/buttons.jpg')}
            />
            <TouchableOpacity onPress={() => Linking.openURL('https://music.youtube.com/playlist?list=OLAK5uy_mNNbqNyzKD1ln3iRYzAQo9q8WXsSXPoP8')}>
                <Text style={{ color: 'blue', marginBottom: 10}}>Ouça Agora! Buttons</Text>
            </TouchableOpacity>
            <Image
            style={styles.album}
            source={require('./assets/images/reminisce.jpg')}
            />
            <TouchableOpacity onPress={() => Linking.openURL('https://music.youtube.com/playlist?list=OLAK5uy_km3EBiK42zErw-JqDFvPsepz5MLfSuVDw')}>
                <Text style={{ color: 'blue', marginBottom: 10}}>Ouça Agora! Reminisce</Text>
            </TouchableOpacity>
            <Image
            style={styles.album}
            source={require('./assets/images/tableOfOne.jpg')}
            />
            <TouchableOpacity onPress={() => Linking.openURL('https://music.youtube.com/playlist?list=OLAK5uy_lzd8X34Jp6UQr1GKLeDNBeez0cn78_o-A')}>
                <Text style={{ color: 'blue', marginBottom: 10}}>Ouça Agora! Table of One</Text>
            </TouchableOpacity>
        </ScrollView>
    )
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
    marginBottom: 10,
  },
  album: {
    height: 200,
    width: 200,
    resizeMode: 'contain',
    marginBottom: 5,
  }
});