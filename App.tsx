import {View, Text, StyleSheet, TextInput} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.searchBarContainer}>
          <FontAwesome name="search" size={15.6} color="#AAAAAA" style={styles.searchIcon} />
          <TextInput 
            style={styles.searchBar}
            placeholder='Enter a Zip Code'
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  searchBarContainer: {
    borderRadius: 4,
    width: 235,
    height: 35,
    backgroundColor: "#EEEEEE",
    flexDirection: "row",
    alignItems: "center",
  },
  searchIcon: {
    marginLeft: 7,
    marginRight: 18,
  },
  searchBar: {
    color: "#AAAAAA",
    fontFamily: "Inter",
    fontSize: 14,
  }
})