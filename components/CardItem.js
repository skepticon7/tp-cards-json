import {View, Text, Image, StyleSheet, Button, Linking} from 'react-native'
export default function CardItem({title , description , image}) {
    return(
        <View style={cardStyles.card}>
            <Image
                source={{url: image}}
                style={cardStyles.cover}
            />
            <View style={cardStyles.body}>
                <Text
                    style={cardStyles.title}
                >
                    {title}
                </Text>
                <Text
                    style={cardStyles.description}
                >
                    {description}
                </Text>
            </View>
            <Button
                color={'#000'}
                onPress={() => Linking.openURL(image)}
                title={'Visualize the Logo here'}
            />
        </View>
    )
}

const cardStyles = StyleSheet.create({
    card: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 10,
        borderStyle:'solid',
        borderColor: '#000',
        borderWidth: 1,
        overflow: 'hidden',
        marginBottom: 16,
        elevation: 3, // ombre Android
    },
    cover: { width: '100%', height: 150 },
    body: { padding: 12 },
    title: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
    desc: { color: '#555' }
})