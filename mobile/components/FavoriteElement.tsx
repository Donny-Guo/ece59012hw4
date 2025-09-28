import {View, Text, Pressable, StyleSheet} from 'react-native';
import { FavoriteItem } from '../utils';

interface FavoriteElementProps extends FavoriteItem {
  onDelete: () => Promise<void> 
}

export default function FavoriteElement({name, region, zipCode, id, onDelete}: FavoriteElementProps){
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.cityText}>
          {name}
        </Text>
        <Text style={styles.stateText}>
          {`${region} (${zipCode})`}
        </Text>
      </View>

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
  cityText: {
    fontSize: 16,
    fontFamily: "Inter",
    fontWeight: "bold",
    color: "#0C0C0C",
  },
  stateText: {
    fontSize: 16,
    fontFamily: "Inter",
    color: "#AAAAAA",
  },
  buttonText: {
    color: "#0A84FF",
    fontSize: 16,
    fontFamily: "Inter",
  }
})