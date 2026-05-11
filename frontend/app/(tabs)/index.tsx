import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  ReturnKeyTypeOptions,
} from 'react-native';

import FeedbackModalComponent, { useFeedbackModal } from '@/components/feedback-modal';
import {
  FREQUENCIA_MAX,
  FREQUENCIA_MIN,
  LIMITE_FREQUENCIA_BAIXA,
  NOTA_MAX,
  NOTA_MIN,
} from '@/constants/academics';
import FormularioAluno from './FormularioAluno';
import { styles } from './styles';

// backend Java
const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ||
  (Platform.OS === 'android' ? 'http://10.0.2.2:8080' : 'http://localhost:8080');
const API_URL = `${API_BASE}/alunos`;

export type Aluno = {
  id: string;
  nome: string;
  frequencia: number;
  notas: number[];
  mediaGeral: number;
};

type CampoNumeroProps = {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing?: () => void;
  inputRef?: React.Ref<TextInput>;
  returnKeyType?: ReturnKeyTypeOptions;
  blurOnSubmit?: boolean;
};

const CampoNumero: React.FC<CampoNumeroProps> = memo(
  ({
    placeholder,
    value,
    onChangeText,
    onSubmitEditing,
    inputRef,
    returnKeyType = 'next',
    blurOnSubmit = true,
  }) => (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      keyboardType="numeric"
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={onSubmitEditing}
      ref={inputRef}
      returnKeyType={returnKeyType}
      blurOnSubmit={blurOnSubmit}
    />
  ),
);

CampoNumero.displayName = 'CampoNumero';

export default function HomeScreen() {

  const [nome, setNome] = useState('');
  const [frequencia, setFrequencia] = useState('');
  const [nota1, setNota1] = useState('');
  const [nota2, setNota2] = useState('');
  const [nota3, setNota3] = useState('');
  const [nota4, setNota4] = useState('');
  const [nota5, setNota5] = useState('');

  const nomeRef = useRef<TextInput | null>(null);
  const frequenciaRef = useRef<TextInput | null>(null);
  const nota1Ref = useRef<TextInput | null>(null);
  const nota2Ref = useRef<TextInput | null>(null);
  const nota3Ref = useRef<TextInput | null>(null);
  const nota4Ref = useRef<TextInput | null>(null);
  const nota5Ref = useRef<TextInput | null>(null);

  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [alunosAcimaMedia, setAlunosAcimaMedia] = useState<Aluno[]>([]);
  const [alunosFrequenciaBaixa, setAlunosFrequenciaBaixa] = useState<Aluno[]>([]);
  const [mediasDisciplinas, setMediasDisciplinas] = useState<number[]>([]);
  const [salvando, setSalvando] = useState(false);

  const { modalConfig, showError, showSuccess, showWarning, showConfirm } =
    useFeedbackModal();

  const carregarTudo = useCallback(async () => {
    const [respAlunos, respAcima, respFreq, respMedias] = await Promise.all([
      fetch(API_URL),
      fetch(`${API_URL}/acima-media-turma`),
      fetch(`${API_URL}/frequencia-baixa?limite=${LIMITE_FREQUENCIA_BAIXA}`),
      fetch(`${API_URL}/medias-disciplinas`),
    ]);

    if (!respAlunos.ok) {
      throw new Error(`Erro ao buscar alunos: ${respAlunos.status}`);
    }
    if (!respAcima.ok) {
      throw new Error(`Erro ao buscar alunos acima da média: ${respAcima.status}`);
    }
    if (!respFreq.ok) {
      throw new Error(`Erro ao buscar alunos com frequência baixa: ${respFreq.status}`);
    }
    if (!respMedias.ok) {
      throw new Error(`Erro ao buscar médias por disciplina: ${respMedias.status}`);
    }

    const dadosAlunos: Aluno[] = await respAlunos.json();
    const dadosAcima: Aluno[] = await respAcima.json();
    const dadosFreq: Aluno[] = await respFreq.json();
    const dadosMedias: number[] = await respMedias.json();

    setAlunos(dadosAlunos);
    setAlunosAcimaMedia(dadosAcima);
    setAlunosFrequenciaBaixa(dadosFreq);
    setMediasDisciplinas(dadosMedias);

    return true;
  }, []);

  useEffect(() => {
    carregarTudo().catch((erro) => {
      console.log('Erro ao carregar dados iniciais:', erro);
    });
  }, [carregarTudo]);

  useEffect(() => {
    nomeRef.current?.focus();
  }, []);

  const handleNomeChange = (text: string) => setNome(text);
  const handleFrequenciaChange = (text: string) => setFrequencia(text);
  const handleNota1Change = (text: string) => setNota1(text);
  const handleNota2Change = (text: string) => setNota2(text);
  const handleNota3Change = (text: string) => setNota3(text);
  const handleNota4Change = (text: string) => setNota4(text);
  const handleNota5Change = (text: string) => setNota5(text);

  const parseNumberInput = useCallback((value: string) => {
    return parseFloat(value.replace(',', '.'));
  }, []);

  const focarCampo = useCallback(
    (ref: React.RefObject<TextInput | null>) => {
      ref.current?.focus();
    },
    [],
  );

  const handleNomeSubmit = useCallback(() => focarCampo(frequenciaRef), [focarCampo]);
  const handleFrequenciaSubmit = useCallback(() => focarCampo(nota1Ref), [focarCampo]);
  const handleNota1Submit = useCallback(() => focarCampo(nota2Ref), [focarCampo]);
  const handleNota2Submit = useCallback(() => focarCampo(nota3Ref), [focarCampo]);
  const handleNota3Submit = useCallback(() => focarCampo(nota4Ref), [focarCampo]);
  const handleNota4Submit = useCallback(() => focarCampo(nota5Ref), [focarCampo]);

  const handleSalvar = useCallback(async () => {
    console.log('Salvando aluno...', nome);

    const camposFaltantes = [
      { valor: nome.trim(), label: 'nome' },
      { valor: frequencia.trim(), label: 'frequência' },
      { valor: nota1.trim(), label: 'nota 1' },
      { valor: nota2.trim(), label: 'nota 2' },
      { valor: nota3.trim(), label: 'nota 3' },
      { valor: nota4.trim(), label: 'nota 4' },
      { valor: nota5.trim(), label: 'nota 5' },
    ]
      .filter(({ valor }) => !valor)
      .map(({ label }) => label);

    if (camposFaltantes.length > 0) {
      const listaCampos = camposFaltantes.join(', ');
      showWarning('Atenção', `Preencha todos os campos: ${listaCampos}.`);
      return;
    }

    const notasNormalizadas = [
      parseNumberInput(nota1),
      parseNumberInput(nota2),
      parseNumberInput(nota3),
      parseNumberInput(nota4),
      parseNumberInput(nota5),
    ];

    const frequenciaNormalizada = parseNumberInput(frequencia);

    if (
      isNaN(frequenciaNormalizada) ||
      frequenciaNormalizada < FREQUENCIA_MIN ||
      frequenciaNormalizada > FREQUENCIA_MAX
    ) {
      showWarning(
        'Atenção',
        `A frequência deve estar entre ${FREQUENCIA_MIN} e ${FREQUENCIA_MAX}%.`,
      );
      return;
    }

    for (let i = 0; i < notasNormalizadas.length; i += 1) {
      const nota = notasNormalizadas[i];
      if (isNaN(nota) || nota < NOTA_MIN || nota > NOTA_MAX) {
        showWarning(
          'Atenção',
          `A nota ${i + 1} deve ser um número entre ${NOTA_MIN} e ${NOTA_MAX}.`,
        );
        return;
      }
    }

    const novoAluno = {
      id: '',
      nome: nome.trim(),
      frequencia: frequenciaNormalizada,
      notas: notasNormalizadas,
    };

    setSalvando(true);

    try {
      const resp = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoAluno),
      });

      if (!resp.ok) {
        console.error('Erro ao salvar aluno. Status:', resp.status);
        showError('Erro', 'Não foi possível salvar o aluno. Tente novamente.');
        return;
      }

      const alunoCriado: Aluno = await resp.json();
      console.log('Aluno salvo com id', alunoCriado.id);

      setAlunos((prev) => [...prev, alunoCriado]);

      try {
        await carregarTudo();
      } catch (erroCarregar) {
        console.error('Erro ao recarregar dados após salvar:', erroCarregar);
        showWarning(
          'Aviso',
          'Aluno salvo, mas não foi possível atualizar a lista com o servidor.',
        );
      }

      setNome('');
      setFrequencia('');
      setNota1('');
      setNota2('');
      setNota3('');
      setNota4('');
      setNota5('');

      focarCampo(nomeRef);
      showSuccess('Sucesso', 'Aluno salvo com sucesso.');
    } catch (erro: any) {
      console.error('Erro na requisição ao salvar aluno:', erro);
      showError(
        'Erro',
        'Falha na comunicação com o servidor. Tente novamente em alguns instantes.',
      );
    } finally {
      setSalvando(false);
    }
  }, [
    carregarTudo,
    frequencia,
    nome,
    nota1,
    nota2,
    nota3,
    nota4,
    nota5,
    parseNumberInput,
    showError,
    showSuccess,
    showWarning,
    focarCampo,
  ]);

  const handleNota5Submit = useCallback(() => {
    handleSalvar();
  }, [handleSalvar]);

  const removerAluno = useCallback(
    async (id: string) => {
      try {
        const resp = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

        if (!resp.ok) {
          console.error('Erro ao remover aluno. Status:', resp.status);
          showError('Erro', 'Não foi possível remover o aluno.');
          return;
        }

        setAlunos((prev) => prev.filter((aluno) => aluno.id !== id));
        showSuccess('Sucesso', 'Aluno removido com sucesso.');

        await carregarTudo();
      } catch (erro: any) {
        console.error('Erro ao remover aluno:', erro);
        setAlunos((prev) => prev.filter((aluno) => aluno.id !== id));
        showWarning(
          'Aviso',
          'Erro de comunicação com o servidor. O aluno foi removido apenas localmente.',
        );
      }
    },
    [carregarTudo, showError, showSuccess, showWarning],
  );

  const confirmarRemocao = useCallback(
    (aluno: Aluno) => {
      showConfirm(
        'Confirmar exclusão',
        `Deseja excluir o aluno ${aluno.nome}?`,
        () => removerAluno(aluno.id),
        { confirmText: 'Excluir' },
      );
    },
    [removerAluno, showConfirm],
  );

  const renderAlunoBase = useCallback(
    (item: Aluno, comBotaoExcluir = false) => {
      const isFrequenciaBaixa = item.frequencia < LIMITE_FREQUENCIA_BAIXA;
      const isMediaAlta = item.mediaGeral >= 7;

      return (
        <View style={styles.alunoCard}>
          <View style={styles.alunoHeader}>
            <Text style={styles.alunoNome}>{item.nome}</Text>
            {comBotaoExcluir && (
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => confirmarRemocao(item)}
              >
                <Text style={styles.deleteButtonText}>Excluir</Text>
              </TouchableOpacity>
            )}
          </View>

          <Text
            style={[
              styles.alunoInfo,
              isFrequenciaBaixa && styles.alunoInfoWarning,
            ]}
          >
            Frequência: {item.frequencia}%
          </Text>

          <Text style={styles.alunoInfo}>Notas: {item.notas.join(', ')}</Text>

          <Text
            style={[styles.alunoInfo, isMediaAlta && styles.alunoInfoSuccess]}
          >
            Média geral: {item.mediaGeral.toFixed(2)}
          </Text>
        </View>
      );
    },
    [confirmarRemocao],
  );

  const renderAluno = ({ item }: { item: Aluno }) => renderAlunoBase(item);
  const renderAlunoComDelete = ({ item }: { item: Aluno }) =>
    renderAlunoBase(item, true);

  const notasCampos = useMemo(
    () => [
      {
        placeholder: 'Nota 1',
        value: nota1,
        onChangeText: handleNota1Change,
        onSubmitEditing: handleNota1Submit,
        inputRef: nota1Ref,
        returnKeyType: 'next' as ReturnKeyTypeOptions,
        blurOnSubmit: false,
      },
      {
        placeholder: 'Nota 2',
        value: nota2,
        onChangeText: handleNota2Change,
        onSubmitEditing: handleNota2Submit,
        inputRef: nota2Ref,
        returnKeyType: 'next' as ReturnKeyTypeOptions,
        blurOnSubmit: false,
      },
      {
        placeholder: 'Nota 3',
        value: nota3,
        onChangeText: handleNota3Change,
        onSubmitEditing: handleNota3Submit,
        inputRef: nota3Ref,
        returnKeyType: 'next' as ReturnKeyTypeOptions,
        blurOnSubmit: false,
      },
      {
        placeholder: 'Nota 4',
        value: nota4,
        onChangeText: handleNota4Change,
        onSubmitEditing: handleNota4Submit,
        inputRef: nota4Ref,
        returnKeyType: 'next' as ReturnKeyTypeOptions,
        blurOnSubmit: false,
      },
      {
        placeholder: 'Nota 5',
        value: nota5,
        onChangeText: handleNota5Change,
        onSubmitEditing: handleNota5Submit,
        inputRef: nota5Ref,
        returnKeyType: 'done' as ReturnKeyTypeOptions,
      },
    ],
    [
      handleNota1Change,
      handleNota2Change,
      handleNota3Change,
      handleNota4Change,
      handleNota5Change,
      handleNota1Submit,
      handleNota2Submit,
      handleNota3Submit,
      handleNota4Submit,
      handleNota5Submit,
      nota1,
      nota2,
      nota3,
      nota4,
      nota5,
    ],
  );

  return (
    <>
      <View style={styles.backgroundDecor} pointerEvents="none">
        <View style={styles.backgroundAccent} />
        <View style={styles.backgroundAccentSecondary} />
      </View>

      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Painel da turma</Text>
              </View>
            </View>

            <Text style={styles.titulo}>Olá, Professor Carlos</Text>

            <Text style={styles.subtitulo}>
              Acompanhe o cadastro de alunos, suas médias e frequências nesta tela.
            </Text>
          </View>

          <FormularioAluno
            nome={nome}
            onNomeChange={handleNomeChange}
            frequencia={frequencia}
            onFrequenciaChange={handleFrequenciaChange}
            notasCampos={notasCampos}
            CampoNumeroComponent={CampoNumero}
            handleSalvar={handleSalvar}
            salvando={salvando}
            nomeInputRef={nomeRef}
            frequenciaInputRef={frequenciaRef}
            onNomeSubmitEditing={handleNomeSubmit}
            onFrequenciaSubmitEditing={handleFrequenciaSubmit}
          />

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardAccent} />

              <View>
                <Text style={styles.cardTitle}>Alunos cadastrados</Text>
                <Text style={styles.cardSubtitle}>
                  Gerencie a lista principal e remova cadastros rapidamente.
                </Text>
              </View>
            </View>

            {alunos.length === 0 ? (
              <Text style={styles.textoCentro}>
                Nenhum aluno cadastrado. Preencha o formulário acima para começar.
              </Text>
            ) : (
              <FlatList
                data={alunos}
                keyExtractor={(item) => item.id}
                renderItem={renderAlunoComDelete}
                scrollEnabled={false}
              />
            )}
          </View>

          <View style={[styles.card, styles.cardPositive]}>
            <View style={styles.cardHeader}>
              <View style={[styles.cardAccent, styles.cardAccentSuccess]} />

              <View>
                <Text style={styles.cardTitle}>Acima da média da turma</Text>
                <Text style={styles.cardSubtitle}>
                  Destaque rápido para quem está indo além do esperado.
                </Text>
              </View>
            </View>

            {alunosAcimaMedia.length === 0 ? (
              <Text style={styles.textoCentro}>
                {alunos.length === 1
                  ? 'Cadastre mais de um aluno para ver quem está acima da média da turma.'
                  : 'Nenhum aluno acima da média no momento.'}
              </Text>
            ) : (
              <FlatList
                data={alunosAcimaMedia}
                keyExtractor={(item) => item.id}
                renderItem={renderAluno}
                scrollEnabled={false}
              />
            )}
          </View>

          <View style={[styles.card, styles.cardAlert]}>
            <View style={styles.cardHeader}>
              <View style={[styles.cardAccent, styles.cardAccentAlert]} />

              <View>
                <Text style={styles.cardTitle}>{`Frequência abaixo de ${LIMITE_FREQUENCIA_BAIXA}%`}</Text>
                <Text style={styles.cardSubtitle}>
                  Monitore ausências e aja antes de virar um problema.
                </Text>
              </View>
            </View>

            {alunosFrequenciaBaixa.length === 0 ? (
              <Text style={styles.textoCentro}>
                Nenhum aluno com frequência baixa no momento.
              </Text>
            ) : (
              <FlatList
                data={alunosFrequenciaBaixa}
                keyExtractor={(item) => item.id}
                renderItem={renderAluno}
                scrollEnabled={false}
              />
            )}
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardAccent} />

              <View>
                <Text style={styles.cardTitle}>Média da turma por disciplina</Text>
                <Text style={styles.cardSubtitle}>
                  Visualize rapidamente a performance geral em cada matéria.
                </Text>
              </View>
            </View>

            {mediasDisciplinas.length === 0 ? (
              <Text style={styles.textoCentro}>Nenhuma média calculada ainda.</Text>
            ) : (
              mediasDisciplinas.map((media, index) => (
                <Text key={index} style={styles.alunoInfo}>
                  {`Disciplina ${index + 1}: ${media.toFixed(2)}`}
                </Text>
              ))
            )}
          </View>
        </ScrollView>
      </SafeAreaView>

      <FeedbackModalComponent {...modalConfig} />
    </>
  );
}
