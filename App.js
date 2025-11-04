import { StatusBar, Text, View , StyleSheet } from 'react-native';
import CardList from "./components/CardList";

export default function App() {
  return (
    <View style={appStyles.screen}>
      <StatusBar />
      <CardList />
    </View>
  );
}

const appStyles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#f6f7fb' }
});

