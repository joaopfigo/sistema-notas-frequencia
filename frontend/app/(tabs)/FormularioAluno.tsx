import React, { ComponentType } from 'react';
import { View, Text, TextInput, Button, ReturnKeyTypeOptions } from 'react-native';
import { styles } from './styles';

// Props dos campos numéricos (frequência e notas)
type CampoNumeroProps = {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing?: () => void;
  inputRef?: any; // aceita useRef, createRef etc. sem brigar com o TS
  returnKeyType?: ReturnKeyTypeOptions;
  blurOnSubmit?: boolean;
};

type FormularioAlunoProps = {
  nome: string;
  onNomeChange: (text: string) => void;
  frequencia: string;
  onFrequenciaChange: (text: string) => void;
  notasCampos: CampoNumeroProps[];
  CampoNumeroComponent: ComponentType<CampoNumeroProps>;
  handleSalvar: () => void;
  salvando: boolean;
  nomeInputRef?: any;
  frequenciaInputRef?: any;
  onNomeSubmitEditing?: () => void;
  onFrequenciaSubmitEditing?: () => void;
};

const FormularioAluno: React.FC<FormularioAlunoProps> = ({
  nome,
  onNomeChange,
  frequencia,
  onFrequenciaChange,
  notasCampos,
  CampoNumeroComponent,
  handleSalvar,
  salvando,
  nomeInputRef,
  frequenciaInputRef,
  onNomeSubmitEditing,
  onFrequenciaSubmitEditing,
}) => {
  return (
    <View style={[styles.card, styles.form]}>
      <Text style={styles.cardTitle}>Cadastro de alunos</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do aluno"
        value={nome}
        onChangeText={onNomeChange}
        ref={nomeInputRef}
        returnKeyType="next"
        onSubmitEditing={onNomeSubmitEditing}
        blurOnSubmit={false}
      />

      <CampoNumeroComponent
        placeholder="Frequência (%)"
        value={frequencia}
        onChangeText={onFrequenciaChange}
        inputRef={frequenciaInputRef}
        onSubmitEditing={onFrequenciaSubmitEditing}
        returnKeyType="next"
        blurOnSubmit={false}
      />

      {notasCampos.map((nota) => (
        <CampoNumeroComponent
          key={nota.placeholder}
          {...nota}
        />
      ))}

      <Button
        title={salvando ? 'Salvando...' : 'Salvar aluno'}
        onPress={handleSalvar}
        disabled={salvando}
      />
    </View>
  );
};

export default FormularioAluno;
