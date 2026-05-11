package com.empresa.academico;

import java.util.List;

public class Aluno {

    private String id;
    private String nome;
    private Double frequencia; 
    private List<Double> notas;
    private Double mediaGeral;

    public Aluno() {
    }

    public Aluno(String id, String nome, Double frequencia,
                 List<Double> notas, Double mediaGeral) {
        this.id = id;
        this.nome = nome;
        this.frequencia = frequencia;
        this.notas = notas;
        this.mediaGeral = mediaGeral;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public Double getFrequencia() {
        return frequencia;
    }

    public void setFrequencia(Double frequencia) {
        this.frequencia = frequencia;
    }

    public List<Double> getNotas() {
        return notas;
    }

    public void setNotas(List<Double> notas) {
        this.notas = notas;
    }

    public Double getMediaGeral() {
        return mediaGeral;
    }

    public void setMediaGeral(Double mediaGeral) {
        this.mediaGeral = mediaGeral;
    }
}
