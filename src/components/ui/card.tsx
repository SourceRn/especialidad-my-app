import { Image, Pressable, StyleSheet, Text, View } from "react-native";

interface CardProps {
    title: string;
    image: string;
    description: string;
    onPress?: () => void;
}

const Card = ({title, image, description, onPress}: CardProps ) => {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.card,
                    pressed && styles.cardPressed,
            ]}
        >
            <Image source={{ uri: image }} style={styles.image} />
            <View style={styles.content}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description}>{description}</Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 10,
        marginVertical: 10,
        marginHorizontal: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3, 
        overflow: 'hidden',
    },
    cardPressed: {
        opacity: 0.85,
        transform: [{scale: 0.98}],
    },
    image: {
        width: '100%',
        height: 700,
        resizeMode: 'cover',
    },
    content: {
        padding: 15,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333333',
        marginBottom: 5,
    },
    description: {
        fontSize: 14,
        color: '#666666',
        lineHeight: 20,
    }
});

export default Card;