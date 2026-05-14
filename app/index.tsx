import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Header from "./componentes/header";
import tarefas from "./dados/tarefas";

interface Tarefa {
  id: number;
  title: string;
  description: string;
  status: string;
  photo: any;
}

function ItemTarefa({ item }: { item: Tarefa }) {
  return (
    <View style={estilos.card}>
      <Image source={item.photo} style={estilos.foto} />
      <Text style={estilos.titulo}>{item.title}</Text>
      <Text style={estilos.status}>{item.status}</Text>
      <Text style={estilos.descricao}>{item.description}</Text>
    </View>
  );
}

export default function Index() {
  return (
    <SafeAreaView style={estilos.container}>
      <Header titulo="Minhas Tarefas" />
      <FlatList
        contentContainerStyle={estilos.lista}
        data={tarefas}
        renderItem={({ item }: { item: Tarefa }) => <ItemTarefa item={item} />}
        keyExtractor={(item: Tarefa) => item.id.toString()}
      />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F0FF",
  },
  lista: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 22,
    marginBottom: 16,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  foto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  status: {
    fontSize: 14,
    color: "#888",
    marginBottom: 10,
  },
  descricao: {
    fontSize: 16,
    textAlign: "center",
  },
});
