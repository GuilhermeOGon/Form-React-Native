import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function App() {
  const [alunos, setAlunos] = useState([]);
  const [mensagem, setMensagem] = useState('');
  const [editandoIndex, setEditandoIndex] = useState(null);

  const [nome, setNome] = useState('');
  const [dataNasc, setDataNasc] = useState('');
  const [endereco, setEndereco] = useState('');
  const [telefone, setTelefone] = useState('');
  const [celular, setCelular] = useState('');
  const [rg, setRg] = useState('');
  const [cpf, setCpf] = useState('');
  const [escolaridade, setEscolaridade] = useState('');

  function maskData(v) {
    return v.replace(/\D/g, '')
      .slice(0, 8)
      .replace(/(\d{2})(\d)/, '$1/$2')
      .replace(/(\d{2})(\d)/, '$1/$2');
  }

  function maskTelefone(v) {
    return v.replace(/\D/g, '')
      .slice(0, 10)
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }

  function maskCelular(v) {
    return v.replace(/\D/g, '')
      .slice(0, 11)
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2');
  }

  function maskCPF(v) {
    return v.replace(/\D/g, '')
      .slice(0, 11)
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1-$2');
  }

  function maskRG(v) {
    return v.replace(/\D/g, '')
      .slice(0, 9)
      .replace(/(\d{2})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1-$2');
  }

  function cadastrarAluno() {
    if (!nome || !dataNasc || !endereco || !telefone || !celular || !rg || !cpf || !escolaridade) {
      setMensagem('Preencha todos os campos!');
      return;
    }

    const novoAluno = {
      nome,
      dataNasc,
      endereco,
      telefone,
      celular,
      rg,
      cpf,
      escolaridade
    };

    if (editandoIndex !== null) {
      const listaAtualizada = [...alunos];
      listaAtualizada[editandoIndex] = novoAluno;
      setAlunos(listaAtualizada);
      setEditandoIndex(null);
    } else {
      setAlunos([...alunos, novoAluno]);
    }

    limparCampos();
  }

  function limparCampos() {
    setNome('');
    setDataNasc('');
    setEndereco('');
    setTelefone('');
    setCelular('');
    setRg('');
    setCpf('');
    setEscolaridade('');
    setMensagem('');
  }

  function removerAluno(index) {
    const novaLista = alunos.filter((_, i) => i !== index);
    setAlunos(novaLista);
  }

  function editarAluno(index) {
    const aluno = alunos[index];

    setNome(aluno.nome);
    setDataNasc(aluno.dataNasc);
    setEndereco(aluno.endereco);
    setTelefone(aluno.telefone);
    setCelular(aluno.celular);
    setRg(aluno.rg);
    setCpf(aluno.cpf);
    setEscolaridade(aluno.escolaridade);

    setEditandoIndex(index);
  }

  return (
    <LinearGradient colors={['#1e3a8a', '#3b82f6', '#93c5fd']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Tela de Cadastro</Text>

        <Text>Nome</Text>
        <TextInput style={styles.input} value={nome} maxLength={50} onChangeText={setNome} />

        <Text>Data de Nascimento</Text>
        <TextInput
          style={styles.input}
          value={dataNasc}
          keyboardType="numeric"
          onChangeText={(v) => setDataNasc(maskData(v))}
        />

        <Text>Endereço</Text>
        <TextInput style={styles.input} value={endereco} maxLength={50} onChangeText={setEndereco} />

        <Text>Telefone</Text>
        <TextInput
          style={styles.input}
          value={telefone}
          keyboardType="numeric"
          onChangeText={(v) => setTelefone(maskTelefone(v))}
        />

        <Text>Celular</Text>
        <TextInput
          style={styles.input}
          value={celular}
          keyboardType="numeric"
          onChangeText={(v) => setCelular(maskCelular(v))}
        />

        <Text>RG</Text>
        <TextInput
          style={styles.input}
          value={rg}
          keyboardType="numeric"
          onChangeText={(v) => setRg(maskRG(v))}
        />

        <Text>CPF</Text>
        <TextInput
          style={styles.input}
          value={cpf}
          keyboardType="numeric"
          onChangeText={(v) => setCpf(maskCPF(v))}
        />

        <Text style={{ marginTop: 10 }}>Grau de Escolaridade</Text>

        {["fundamental", "medio", "superior"].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.buttonEscolaridade,
              escolaridade === item && styles.buttonActive,
            ]}
            onPress={() => setEscolaridade(item)}
          >
            <Text
              style={[
                styles.buttonText,
                escolaridade === item && styles.buttonTextActive,
              ]}
            >
              {item === "fundamental"
                ? "Ensino Fundamental"
                : item === "medio"
                ? "Ensino Médio"
                : "Ensino Superior"}
            </Text>
          </TouchableOpacity>
        ))}

        <Button
          title={editandoIndex !== null ? "Atualizar Aluno" : "Cadastrar Aluno"}
          onPress={cadastrarAluno}
        />

        <Text style={styles.mensagem}>{mensagem}</Text>

        <ScrollView style={styles.lista}>
          {alunos.map((aluno, index) => (
            <View key={index} style={styles.card}>
              <Text>Nome: {aluno.nome}</Text>
              <Text>Nascimento: {aluno.dataNasc}</Text>
              <Text>Endereço: {aluno.endereco}</Text>
              <Text>Telefone: {aluno.telefone}</Text>
              <Text>Celular: {aluno.celular}</Text>
              <Text>RG: {aluno.rg}</Text>
              <Text>CPF: {aluno.cpf}</Text>
              <Text>Escolaridade: {aluno.escolaridade}</Text>

              <Button title="Editar" onPress={() => editarAluno(index)} />
              <Button title="Excluir" onPress={() => removerAluno(index)} />
            </View>
          ))}
        </ScrollView>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#fff'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff'
  },
  mensagem: {
    color: 'red',
    marginVertical: 10
  },
  lista: {
    marginTop: 20
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },
  buttonEscolaridade: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  buttonActive: {
    backgroundColor: '#1e3a8a',
    borderColor: '#1e3a8a'
  },
  buttonText: {
    color: '#333'
  },
  buttonTextActive: {
    color: '#fff',
    fontWeight: 'bold'
  }
});
