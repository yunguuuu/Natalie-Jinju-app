import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
export default function RedesSociais() {
    return (
        <ScrollView contentContainerStyle={{alignItems: 'center'}}
    style={{flex: 1}}>
        <Image style={styles.banner}
              source={require('./assets/images/instagram.png')}
              />
    <TouchableOpacity onPress={() => Linking.openURL('https://instagram.com/natalie')}>
    <Text style={{ color: 'blue', marginBottom: 10}}>Instagram</Text>
    </TouchableOpacity>

        <Image style={styles.banner}
              source={require('./assets/images/Spotify.png')}
              />
    <TouchableOpacity onPress={() => Linking.openURL('https://open.spotify.com/intl-pt/artist/5LmCyf1gg9oramCa33bZSu')}>
    <Text style={{ color: 'blue', marginBottom: 10}}>Spotify</Text>
    </TouchableOpacity>

        <Image style={styles.banner}
              source={require('./assets/images/ytmusic.png')}
              />
    <TouchableOpacity onPress={() => Linking.openURL('https://music.youtube.com/channel/UCEph4ucj1C16UuMT2cABtOQ')}>
    <Text style={{ color: 'blue', marginBottom: 10}}>Youtube</Text>
    </TouchableOpacity>

        <Image style={styles.banner}
              source={require('./assets/images/reddit.png')}
              />
    <TouchableOpacity onPress={() => Linking.openURL('https://www.reddit.com/r/nataliejinju/')}>
    <Text style={{ color: 'blue', marginBottom: 10}}>Reddit</Text>
    </TouchableOpacity>
</ScrollView>
    )
}

const styles = StyleSheet.create({
  banner: {
    height: 100,
    width: 100,
    resizeMode: 'contain'
  }
});