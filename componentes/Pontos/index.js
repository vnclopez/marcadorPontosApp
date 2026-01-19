import { View, Text, ImageBackground, Pressable } from "react-native";
import { MaterialCommunityIcons, SimpleLineIcons } from '@expo/vector-icons';
import estilos from './estilos';

export default function Pontos(props) {
    return (
        <ImageBackground style={props.rotacionar ? estilos.containerInvertido : estilos.container}
            source={props.imagem} blurRadius={20}>

            <View style={estilos.containerInterno}>
                <Pressable>
                    <SimpleLineIcons name="minus" size={40} color="white" />
                </Pressable>

                <Text style={estilos.pontos}>20</Text>

                <Pressable>
                    <SimpleLineIcons name="plus" size={40} color="white" />
                </Pressable>
            </View>

            <Pressable>
                <MaterialCommunityIcons name="reload" size={40} color="white" style={estilos.reload} />
            </Pressable>

        </ImageBackground>
    )
}