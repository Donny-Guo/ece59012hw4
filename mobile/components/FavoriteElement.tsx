import {View, Text, Pressable, StyleSheet} from 'react-native';
import { FavoriteItem } from '../utils';
import LocationElement from './LocationElement';

interface FavoriteElementProps extends FavoriteItem {
  onDelete: () => Promise<void> 
}

export default function FavoriteElement({name, region, zipCode, id, onDelete}: FavoriteElementProps){
  return (
    <View style={styles.container}>
      <LocationElement name={name} region={region} zipCode={zipCode} />
      <Pressable onPress={(e) => onDelete()}>
        <Text style={styles.buttonText}>Remove</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingLeft: 11,
    paddingRight: 18,
    paddingBottom: 4,
    paddingTop: 6,
    justifyContent: 'space-between',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: "#CCCCCC"
  },
  buttonText: {
    color: "#0A84FF",
    fontSize: 16,
    fontFamily: "Inter",
  }
})