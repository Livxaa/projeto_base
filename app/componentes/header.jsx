import { StyleSheet, Text, View } from "react-native";
export default function Header({ titulo }) {
  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>{titulo}</Text>
      <Text style={estilos.subtitulo}>
        Gerencie suas tarefas de forma eficiente
      </Text>
    </View>
  );
}
const estilos = StyleSheet.create({
  container: {
    backgroundColor: "#6200EE",
  },
  titulo: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },
  subtitulo: {
    color: "#FFFFFF",
    fontSize: 16,
  },
});
