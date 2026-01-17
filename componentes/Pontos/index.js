import { View, Text, ImageBackground, Pressable } from "react-native";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function Pontos(props) {
    return (
        <ImageBackground>
            <View>
                <Pressable>
                    <MaterialCommunityIcons name="minus-circle-outline" size={24} color="black" />
                </Pressable>

                <Text>20</Text>

                <Pressable>
                    <MaterialCommunityIcons name="plus-circle-outline" size={24} color="black" />
                </Pressable>
            </View>

            <Pressable>
                <MaterialCommunityIcons name="reload" size={24} color="black" />
            </Pressable>

        </ImageBackground>
    )
}