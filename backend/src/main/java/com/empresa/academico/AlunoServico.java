package com.empresa.academico;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
import java.util.ArrayList;
import java.util.UUID;

    @Service
    public class AlunoServico {

        private final List<Aluno> alunos = new ArrayList<>();

        public List<Aluno> listarTodos() {
            return alunos;
        }

    public Aluno cadastrar(Aluno aluno) {
        if (aluno.getNome() == null || aluno.getNome().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nome é obrigatório.");
        }

        if (aluno.getFrequencia() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Frequência é obrigatória.");
        }
        if (aluno.getFrequencia() < 0 || aluno.getFrequencia() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Frequência deve estar entre 0 e 100.");
        }

        if (aluno.getNotas() == null || aluno.getNotas().size() != 5) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "É obrigatório informar 5 notas.");
        }

        double soma = 0.0;
        int quantidade = 0;

        for (Double nota : aluno.getNotas()) {
            if (nota == null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Todas as notas devem ser preenchidas.");
            }
            if (nota < 0 || nota > 10) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "As notas devem estar entre 0 e 10.");
            }

            soma += nota;
            quantidade++;
        }

        double media = 0.0;
        if (quantidade > 0) {
            media = soma / quantidade;
        }
        aluno.setMediaGeral(media);

        if (aluno.getId() == null || aluno.getId().isBlank()) {
            aluno.setId(UUID.randomUUID().toString());
        }

        alunos.add(aluno);
        return aluno;
    }


    public double calcularMediaGeralDaTurma() {
        double soma = 0.0;
        int quantidade = 0;

        for (Aluno a : alunos) {
            if (a.getMediaGeral() != null) {
                soma += a.getMediaGeral();
                quantidade++;
            }
        }

        if (quantidade == 0) {
            return 0.0;
        }

        return soma / quantidade;
    }

    public List<Aluno> listarAlunosAcimaDaMediaDaTurma() {
        double mediaTurma = calcularMediaGeralDaTurma();
        List<Aluno> resultado = new java.util.ArrayList<>();

        for (Aluno a : alunos) {
            if (a.getMediaGeral() != null && a.getMediaGeral() > mediaTurma) {
                resultado.add(a);
            }
        }

        return resultado;
    }

    public List<Aluno> listarAlunosComFrequenciaAbaixoDe(double limitePercentual) {
        List<Aluno> resultado = new java.util.ArrayList<>();

        for (Aluno a : alunos) {
            if (a.getFrequencia() != null && a.getFrequencia() < limitePercentual) {
                resultado.add(a);
            }
        }

        return resultado;
    }

    public java.util.List<Double> calcularMediasPorDisciplina() {
        final int NUM_DISCIPLINAS = 5;
        double[] medias = new double[NUM_DISCIPLINAS];

        if (alunos.isEmpty()) {
            java.util.List<Double> zeros = new java.util.ArrayList<>();
            for (int i = 0; i < NUM_DISCIPLINAS; i++) {
                zeros.add(0.0);
            }
            return zeros;
        }

        for (int i = 0; i < NUM_DISCIPLINAS; i++) {
            double soma = 0.0;
            int quantidade = 0;

            for (Aluno a : alunos) {
                if (a.getNotas() == null) {
                    continue;
                }
                java.util.List<Double> notas = a.getNotas();

                if (notas.size() <= i) {
                    continue;
                }

                Double nota = notas.get(i);
                if (nota != null) {
                    soma += nota;
                    quantidade++;
                }
            }

            if (quantidade > 0) {
                medias[i] = soma / quantidade;
            } else {
                medias[i] = 0.0;
            }
        }

        java.util.List<Double> resultado = new java.util.ArrayList<>();
        for (int i = 0; i < NUM_DISCIPLINAS; i++) {
            resultado.add(medias[i]);
        }

        return resultado;
    }

    public void removerPorId(String id) {
        Aluno encontrado = null;
        for (Aluno aluno : alunos) {
            if (id.equals(aluno.getId())) {
                encontrado = aluno;
                break;
            }
        }
        if (encontrado == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Aluno não encontrado.");
        }
        alunos.remove(encontrado);
    }

    public void limparTodos() {
        alunos.clear();
    }
}
