import { StyleSheet } from "react-native";

class Container {
    constructor(transform) {
        this.flexBasis = "50%";
        this.width = "100vw";
        this.justifyContent = 'center';
        this.alignItems = 'center';
        this.backgroundColor = "rgba(0,0,0,0.5)";
        this.transform = transform
    }
}

const estilos = StyleSheet.create({
    container: new Container(),
    containerInvertido: new Container([{ rotate: "180deg" }]),
    containerInterno: {
        width: '100%',
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20
    },
    pontos: {
        color: '#fff',
        fontSize: 145,
        textShadowOffset: { width: 1, height: 1 },
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowRadius: 2
    },
    reload: {
        transform: [{ rotateY: "180deg" }]
    }
});

export default estilos;