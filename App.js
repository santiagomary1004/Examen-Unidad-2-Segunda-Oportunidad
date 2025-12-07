import * as React from "react";
import { View, Text, Image } from "react-native";
import { Appbar, Card, Button } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaProvider>
      <InicioScreen />
    </SafeAreaProvider>
);
}

function InicioScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: "#f7f7f7" }}>
      <Appbar.Header><Appbar.Content title="Mi App" /></Appbar.Header>
      <View style={{ padding: 10, alignItems: "flex-end", backgroundColor: "#f7f7f7",}} >
        <Button mode="contained" onPress={() => alert("Botón presionado")}>Botón</Button> </View>

      <View style={{flex: 1, justifyContent: "center", alignItems: "center", padding: 20,}}>
        <Card style={{ padding: 20, width: 220, alignItems: "center" }}>
          <Image
            source={{uri:
                "data:image/png;base64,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",
            }}
            style={{ width: 140, height: 140, borderRadius: 10, marginBottom: 15, }}/>
        </Card>
        <Text style={{ fontSize: 18, marginTop: 20, fontWeight: "600" }}> Maribel Santiago Bautista</Text>

        <View style={{
            flexDirection: "row", justifyContent: "space-between", width: "100%", marginTop: 20, paddingHorizontal: 10, }} >

          <View style={{ width: "48%" }}>
            <Text style={{ fontSize: 12, textAlign: "justify" }}>
              Es un artículo de un periódico o sitio web que presenta datos
              sobre un acontecimiento reciente de manera clara y directa.
            </Text>
          </View>

          <View style={{ width: "48%" }}>
            <Text style={{ fontSize: 12, textAlign: "justify" }}>
              Es un texto que explica cómo operar o montar un objeto como un
              mueble, un dispositivo electrónico o un programa.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
