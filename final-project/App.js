import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator
} from 'react-native';

const Stack = createNativeStackNavigator();

// REPLACE WITH YOUR TMDB API KEY
const API_KEY = 'eeaf118ddc760d3788edb29d7b175766';

function HomeScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovies();
  }, []);

  const getMovies = async () => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
      );

      const data = await response.json();
      setMovies(data.results);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading Movies...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Popular Movies</Text>

      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Details', { movie: item })}
          >
            <Image
              source={{
                uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`
              }}
              style={styles.poster}
            />

            <Text style={styles.title}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

function DetailScreen({ route }) {
  const { movie } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{
          uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        }}
        style={styles.detailPoster}
      />

      <Text style={styles.detailTitle}>{movie.title}</Text>

      <Text style={styles.text}>
        Rating: {movie.vote_average}
      </Text>

      <Text style={styles.text}>
        Release Date: {movie.release_date}
      </Text>

      <Text style={styles.overview}>
        {movie.overview}
      </Text>
    </ScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 10
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15
  },

  card: {
    alignItems: 'center',
    marginBottom: 20
  },

  poster: {
    width: 200,
    height: 300,
    borderRadius: 10
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center'
  },

  detailPoster: {
    width: '100%',
    height: 500,
    borderRadius: 10
  },

  detailTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 15,
    textAlign: 'center'
  },

  text: {
    fontSize: 18,
    marginBottom: 10
  },

  overview: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20
  }
});