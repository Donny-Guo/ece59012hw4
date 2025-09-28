import {
  View, Text, StyleSheet, TextInput,
  Modal, Pressable, Platform
} from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState, useEffect, useRef } from 'react';
import {
  type Unit, TEMPERATURE_UNIT, SPEED_UNIT, FavoriteItem,
  fetchFavorites, postFavorite, deleteFavorite
} from "./utils"
import FavoriteElement from './components/FavoriteElement';


const SERVER_BASE_URL = 
  Platform.OS ===
    "android"
    ? "http://10.0.2.2:4000"
    : "http://localhost:4000";

export default function App() {
  const [userInput, setUserInput] = useState<string>("");
  const [showModal, setShowModal] = useState<boolean>(true);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const inputRef = useRef<TextInput>(null);
  const isZipCodeValid: boolean = /(^\d{5}$)|(^\d{5}-\d{4}$)/.test(userInput);

  const getFavorites = async () => {
    const response: FavoriteItem[] = await fetchFavorites(SERVER_BASE_URL);
    setFavorites(response);
  }

  const removeFavorite = async(id: string, url: string) => {
    deleteFavorite(id, url);
  }

  useEffect(() => {
    getFavorites();
  }, []);

  const favoriteElements = favorites.map(item => (
    <FavoriteElement key={item.id} {...item} onDelete={async () => {
      await removeFavorite(String(item.id), SERVER_BASE_URL);
      await getFavorites();
    }}/>
  ));

  console.log("favorites:", favorites);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Pressable onPress={() => {
          setShowModal(true);
        }}>
          <View style={styles.searchBarContainer}>
            <FontAwesome name="search" size={15.6} color="#AAAAAA" style={styles.searchIcon} />
            <Text style={styles.searchBar}>
              Enter a Zip Code
            </Text>
          </View>
        </Pressable>

        <Text style={{ marginTop: 12, }}>
          Touch the search bar to enter a zip code
        </Text>

      </SafeAreaView>

      <Modal
        visible={showModal}
        animationType='slide'
        transparent={false}
        onShow={() => inputRef.current?.focus()}
      >
        <SafeAreaProvider>
          <SafeAreaView style={[styles.modalContainer]}>
            <View style={styles.searchBarRowContainer}>
              <View style={[styles.searchBarContainer]}>
                <FontAwesome name="search" size={15.6} color="#AAAAAA" style={styles.searchIcon} />
                <TextInput
                  style={styles.searchBar}
                  placeholder='Enter a Zip Code'
                  value={userInput}
                  onChangeText={(text) => setUserInput(text)}
                  ref={inputRef}
                />
              </View>

              <Pressable onPress={e => setShowModal(false)}>
                <Text style={styles.buttonText}>
                  Cancel
                </Text>
              </Pressable>
            </View>

            <Text style={{ fontSize: 20, marginBottom: 18, marginTop: 27 }}>
              Search Results:
            </Text>

            <View style={styles.searchResult}>

            </View>

            <Text style={{fontSize: 20, marginBottom: 26}}>
              Favorites:
            </Text>

            <View style={styles.favorites}>
              {favoriteElements}
            </View>
          </SafeAreaView>
        </SafeAreaProvider>
      </Modal>
    </SafeAreaProvider>
  )
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 16,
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
  },
  modalContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 16,
  },
  searchBarRowContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buttonText: {
    color: "#0A84FF",
    fontSize: 14,
    fontFamily: "Inter",
    marginRight: 18,
  },
  searchResult: {
    borderColor: "#CCCCCC",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    width: "100%",
    height: 48,
    marginBottom: 43,
  },
  favorites: {
    flex: 1,
  }
})