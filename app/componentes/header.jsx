import { StyleSheet, Text, View } from "react-native";
export default function Header({ titulo }) {
  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>{titulo}</Text>
      <Text style={estilos.subtitulo}>
        Gerencie suas tarefas com facilidade
      </Text>
      <View style={estilos.badgeContainer}>
        <Text style={estilos.badgeText}>Hoje é dia de entrega</Text>
      </View>
    </View>
  );
}
const estilos = StyleSheet.create({
  container: {
    backgroundColor: "#6D28D9",
    paddingTop: 40,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  titulo: {
    color: "#F8FAFC",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitulo: {
    color: "#E9D5FF",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  badgeContainer: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  badgeText: {
    color: "#F8FAFC",
    fontSize: 14,
    fontWeight: "600",
  },
});
