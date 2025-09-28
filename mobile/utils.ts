import { Alert } from "react-native";
export type Unit = "metric" | "imperial";
export const TEMPERATURE_UNIT: Record<Unit, string> = {
  "metric": '\u2103',
  "imperial": '\u2109'
}
export const SPEED_UNIT: Record<Unit, string> = {
  "metric": "KPH",
  "imperial": "MPH"
}
export interface FavoriteItem {
  id: number
  name: string,
  region: string,
  zipCode: string,
};

// send a get request to server in order to
// fetch all favorite locations
export async function fetchFavorites(url: string): Promise<FavoriteItem[]> {
  try {
    const response = await fetch(`${url}/favorites`);
    const json = await response.json();
    if (!response.ok) {
      Alert.alert(`Fail to get favorites: ${json.error?.message}`)
      return [];
    }
    return json;
  } catch (error) {
    console.error(getErrorMessage(error));
    return [];
  }
}

// send a post request to server in order to 
// add a new location to favorites
export async function postFavorite(zipCode: string, name: string, region: string, url: string): Promise<number> {

  const favoriteItem = {
    zipCode,
    name,
    region,
  }
  try {
    const response = await fetch(`${url}/favorites`, {
      method: "POST",
      body: JSON.stringify(favoriteItem),
      headers: {
        "Content-Type": "application/json"
      },
    });
    const json = await response.json();
    if (!response.ok) {
      Alert.alert(`Fail to add new favorite: ${json.error?.message}`)
      return -1;
    }
    return json.id;
  } catch (error) {
    console.error(getErrorMessage(error));
    return -1;
  }
}

// send a delete request to the server
// in order to delete a favorite item
// return true if deletion is successful
export async function deleteFavorite(id: string, url: string): Promise<boolean> {
  try {
    const response = await fetch(`${url}/favorites/${id}`, {
      method: "DELETE"
    })
    if (response.ok) {
      return true; 
    } else {
      Alert.alert(`Failed to delete favorite with id ${id}.`)
      return false;
    }
  } catch (error) {
    console.error(getErrorMessage(error));
    return false;
  }
}

// A local helper function to handle error messages in try-catch
function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}