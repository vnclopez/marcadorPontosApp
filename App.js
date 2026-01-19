import { View } from 'react-native';
import Pontos from './componentes/Pontos';
import imgAzul from './assets/blue.jpg';
import imgVerde from './assets/green.jpg';

export default function App() {
  return (
    <View>
      <Pontos imagem={imgAzul} rotacionar={true} />
      <Pontos imagem={imgVerde} rotacionar={false} />
    </View>
  );
}