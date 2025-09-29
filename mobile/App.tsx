import {
  View, Text, StyleSheet, TextInput,
  Modal, Pressable, Platform, ActivityIndicator
} from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState, useEffect, useRef } from 'react';
import {
  type Unit, TEMPERATURE_UNIT, SPEED_UNIT, CurrentWeather, CurrentLocation,
  ForecastWeather, ForecastData, FavoriteItem,
  fetchFavorites, postFavorite, deleteFavorite, fetchForecastData
} from "./utils"
import FavoriteElement from './components/FavoriteElement';
import LocationElement from './components/LocationElement';
import WeatherElement from './components/WeatherElement';

const SERVER_BASE_URL =
  Platform.OS ===
    "android"
    ? "http://10.0.2.2:4000"
    : "http://localhost:4000";

export default function App() {
  const [loading, setLoading] = useState<boolean>(false);
  const [userInput, setUserInput] = useState<string>("");
  const [showModal, setShowModal] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [forecastData, setForecastData] = useState<ForecastData | null>(null);
  const unit = useRef<Unit>("imperial");
  const inputRef = useRef<TextInput>(null);
  const zipCode = useRef<string>("");
  let currentWeather: Record<Unit, CurrentWeather> | null = null;
  let currentLocation: CurrentLocation | null = null;
  let forecastWeather: Record<Unit, ForecastWeather[]> | null = null;

  const isZipCodeValid: boolean = /(^\d{5}$)|(^\d{5}-\d{4}$)/.test(userInput);

  const getForecastData = async (zipCode: string): Promise<number> => {
    setLoading(true);
    const response = await fetchForecastData(zipCode);
    if (response != null) {
      setForecastData(response);
      setLoading(false);
      return 0; // success
    }
    setLoading(false);
    return -1; // failure
  }

  useEffect(() => {
    const validateUserInput = async () => {
      if (await getForecastData(userInput) === 0) {
        zipCode.current = userInput;
      };
    }
    if (isZipCodeValid) {
      validateUserInput();
    }
  }, [userInput]);


  if (forecastData != null) {
    const {
      location: { name, region },
      current: {
        temp_c, temp_f,
        feelslike_c, feelslike_f,
        wind_mph, wind_kph, wind_dir
      },
      forecast: {
        forecastday: [{
          astro: {
            sunrise, sunset,
          }, ...restOfFirstDay
        }, ...restOfForecast]
      }
    } = forecastData;

    currentLocation = {
      name, region, zipCode: zipCode.current
    }
    currentWeather = {
      "imperial": {
        temp: temp_f,
        feelslike: feelslike_f,
        wind: wind_mph,
        wind_dir,
        sunrise,
        sunset
      },
      "metric": {
        temp: temp_c,
        feelslike: feelslike_c,
        wind: wind_kph,
        wind_dir,
        sunrise,
        sunset
      }
    }

    const forecast_day = forecastData['forecast']['forecastday']
    if (Array.isArray(forecast_day)) {
      const forecast_day_metric = forecast_day.map(item => (
        {
          "date": item['date'],
          "maxTemp": item['day']['maxtemp_c'],
          "minTemp": item['day']['mintemp_c'],
          "iconLink": "https:" + item['day']['condition']['icon']
        }
      ));
      const forecast_day_imperial = forecast_day.map(item => (
        {
          "date": item['date'],
          "maxTemp": item['day']['maxtemp_f'],
          "minTemp": item['day']['mintemp_f'],
          "iconLink": "https:" + item['day']['condition']['icon']
        }
      ));
      forecastWeather = {
        "metric": forecast_day_metric,
        "imperial": forecast_day_imperial
      }
    }
  }


  const getFavorites = async () => {
    const response: FavoriteItem[] = await fetchFavorites(SERVER_BASE_URL);
    setFavorites(response);
  }

  const addFavorite = async () => {
    if (currentLocation != null) {
      const { zipCode, name, region } = currentLocation;
      const response: number = await postFavorite(zipCode, name, region, SERVER_BASE_URL);
      if (response != -1) { // if success
        getFavorites();
      }
    }
  }

  const removeFavorite = async (id: string, url: string) => {
    const response = await deleteFavorite(id, url);
    if (response === true) {
      // console.log("successfully remove item with id:", id);
      await getFavorites();
    }
  }

  useEffect(() => {
    getFavorites();
  }, []);

  const favoriteElements = favorites.map(item => (
    <FavoriteElement key={item.id} {...item}
      onDelete={async () => {
        await removeFavorite(String(item.id), SERVER_BASE_URL);
      }}
      updateInput={() => {
        setUserInput(item.zipCode);
        setShowModal(false);
      }}
    />
  ));

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Pressable onPress={() => {
          setShowModal(true);
          setUserInput("");
        }}>
          <View style={styles.searchBarContainer}>
            <FontAwesome name="search" size={15.6} color="#AAAAAA" style={styles.searchIcon} />
            <Text style={styles.searchBar}>
              Enter a Zip Code
            </Text>
          </View>
        </Pressable>

        {
          (currentLocation != null) && (currentWeather != null) && (forecastWeather != null)
            ? <WeatherElement
              currentLocation={currentLocation}
              currentWeather={currentWeather}
              forecastWeather={forecastWeather}
              unit={unit.current}
              favorites={favorites}
              url={SERVER_BASE_URL}
              onAddFavorite={addFavorite}
              onRemoveFavorite={removeFavorite}
            />
            : <Text style={{ marginTop: 12, }}>
              Touch the search bar to enter a zip code
            </Text>
        }


      </SafeAreaView>

      <Modal
        visible={showModal}
        animationType='slide'
        transparent={false}
        navigationBarTranslucent={true}
        statusBarTranslucent={true}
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

            <Pressable onPress={e => {
              if (isZipCodeValid === true && loading === false) {
                setShowModal(false);
                setUserInput("");
              }
            }}>
              <View style={styles.searchResult}>
                {isZipCodeValid && (userInput === currentLocation?.zipCode)
                  && (
                    loading
                      ? <ActivityIndicator />
                      : (currentLocation != null && <LocationElement {...currentLocation} />)
                  )
                }
              </View>
            </Pressable>


            <Text style={{ fontSize: 20, marginBottom: 26 }}>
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
    justifyContent: 'center',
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