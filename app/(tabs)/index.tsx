import React, { useState } from "react";
import { View, Text, TextInput, Alert, KeyboardAvoidingView } from "react-native";
import { Appbar, Button } from "react-native-paper";

export default function App() {
  const [gasolina, setGasolina] = useState("");
  const [etanol, setEtanol] = useState("");
  const [resultado, setResultado] = useState("");

  const calcular = () => {
    // Validações
    if (!gasolina || !etanol) {
      Alert.alert("Atenção!", "Obrigatório informar o valor da gasolina e do etanol!");
      return;
    }

    const g = parseFloat(gasolina);
    const e = parseFloat(etanol);

    if (g <= 0 || e <= 0) {
      Alert.alert("Atenção!", "Os valores não podem ser zero ou negativos!");
      return;
    }

    // Cálculo percentual
    const percentual = (e / g) * 100;
    let mensagem = "";

    if (percentual <= 70) {
      mensagem = `${percentual.toFixed(0)}% Recomendamos o uso do Etanol`;
    } else {
      mensagem = `${percentual.toFixed(0)}% Recomendamos o uso da Gasolina`;
    }

    setResultado(mensagem);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Appbar */}
      <Appbar.Header>
        <Appbar.Content title="Calculadora Flex" />
      </Appbar.Header>

      {/* Conteúdo */}
      <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
        <TextInput
          placeholder="Preço da Gasolina"
          keyboardType="numeric"
          value={gasolina}
          onChangeText={setGasolina}
          style={{
            borderBottomWidth: 1,
            marginBottom: 20,
            padding: 10,
            fontSize: 16,
          }}
        />
        <TextInput
          placeholder="Preço do Etanol"
          keyboardType="numeric"
          value={etanol}
          onChangeText={setEtanol}
          style={{
            borderBottomWidth: 1,
            marginBottom: 20,
            padding: 10,
            fontSize: 16,
          }}
        />

        <Button
          mode="contained"
          onPress={calcular}
          style={{ marginTop: 10, padding: 5, borderRadius: 5 }}
        >
          CALCULAR
        </Button>

        {resultado ? (
          <Text style={{ marginTop: 20, fontSize: 18, textAlign: "center" }}>
            {resultado}
          </Text>
        ) : null}
      </View>
    </KeyboardAvoidingView>
  );
}

