import * as ImagePicker from  'expo-image-picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput
} from 'react-native';
import { createCard, updateCard } from '../../services/cards';
import { CardItem } from '../../types/CardItem';

export default function FormScreen() {
    const [ card ] = useLocalSearchParams<{ card?: string }>();
    const editing: CardItem | null = card ? JSON.parse(card) : null;
    const router = useRouter();

    const [ title, setTitle ] = useState(editing?.title ?? '');
    const [description, setDescription] = useState(editing?.description ?? '');
    const [imageUrl, setImageUrl] = useState<string | null>(editing?.image ?? null);
    const [saving, setSaving] = useState(false);

    const pickImage = async () => {
        if(Platform.OS !== 'web') {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permiso denegado', 'Necesitamos acceso a tus fotos');
                return;
            }
        }
    
        const result = await ImagePicker.launchImageLibraryAsync({
            //mediaTypes: ImagePicker.MediaTypeOptions.Image,
            mediaTypes: ['images'],
            allowedEditing: true,
            aspect: [4, 3],
            quality: 0.8,
        });

        if (!result.canceled && result.assets[0]) {
            setImageUrl(result.assets[0].url);
        } 
    };

    const handleSave = async () => {
        if(!title.trim() || !description.trim() || !imageUrl) {
            Alert.alert('Error', 'Todos los campos son obligatorios');
            return;
        }

        try {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('description', description);

            const isNewImage = imageUrl !== editing?.image;
            if (isNewImage) {
                if(Platform.OS === 'web') {
                    const response = await fetch(imageUrl);
                    const blob = await response.blob();
                    formData.append('image', blob, 'photo.jpg');
                } else {
                    const filename = imageUrl.split('/').pop() || 'photo.jpg';
                }
            }
        } catch {

        }
    }
}