import CardItem from "./CardItem";
import {FlatList, View , StyleSheet} from "react-native";
import cards from '../data/cards.json';

export default function CardList() {
    const list = ({item}) => (
        <CardItem
            title={item.title}
            description={item.description}
            image={item.image}
        />
    )

    return(
        <View
            style={cardListStyles.container}
        >
            <FlatList
                data={cards}
                renderItem={list}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{padding : 16}}
                showVerticalScrollIndicator={false}
            />
        </View>
    )

}

const cardListStyles = StyleSheet.create({
    container: {
        flex: 1
    }
})