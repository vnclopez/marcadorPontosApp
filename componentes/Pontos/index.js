import { useState } from "react";
import { View, Text, ImageBackground, Pressable } from "react-native";
import { MaterialCommunityIcons, SimpleLineIcons } from '@expo/vector-icons';
import estilos from './estilos';

export default function Pontos(props) {
    const valorInicial = 20;
    const [valorPontos, setValorPontos] = useState(valorInicial);

    function incrementar() {
        if (valorPontos < 99)
            setValorPontos(valorPontos + 1);
    }

    function decrementar() {
        if (valorPontos > 0)
            setValorPontos(valorPontos - 1);
    }

    function resetar() {
        setValorPontos(valorInicial);
    }

    return (
        <ImageBackground style={props.rotacionar ? estilos.containerInvertido : estilos.container}
            source={props.imagem} blurRadius={20}>

            <View style={estilos.containerInterno}>
                <Pressable onPress={decrementar}>
                    <SimpleLineIcons name="minus" size={40} color="white" />
                </Pressable>

                <Text style={estilos.pontos}>{valorPontos}</Text>

                <Pressable onPress={incrementar}>
                    <SimpleLineIcons name="plus" size={40} color="white" />
                </Pressable>
            </View>

            <Pressable onPress={resetar}>
                <MaterialCommunityIcons name="reload" size={40} color="white" style={estilos.reload} />
            </Pressable>

        </ImageBackground>
    )
}