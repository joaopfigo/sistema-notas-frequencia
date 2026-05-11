package com.empresa.academico;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/alunos")
@CrossOrigin(origins = "*")
public class ControladorAlunos {

    private final AlunoServico alunoServico;

    public ControladorAlunos(AlunoServico alunoServico) {
        this.alunoServico = alunoServico;
    }

    @GetMapping
    public List<Aluno> listar() {
        return alunoServico.listarTodos();
    }

    @PostMapping
    public Aluno criar(@RequestBody Aluno aluno) {
        return alunoServico.cadastrar(aluno);
    }

    @DeleteMapping
    public void limpar() {
        alunoServico.limparTodos();
    }

    @DeleteMapping("/{id}")
    public void remover(@PathVariable String id) {
        alunoServico.removerPorId(id);
    }

    @GetMapping("/acima-media-turma")
    public List<Aluno> listarAcimaMediaTurma() {
        return alunoServico.listarAlunosAcimaDaMediaDaTurma();
    }

    @GetMapping("/frequencia-baixa")
    public List<Aluno> listarComFrequenciaBaixa(
            @RequestParam(name = "limite", defaultValue = "75") double limite) {
        return alunoServico.listarAlunosComFrequenciaAbaixoDe(limite);
    }

    @GetMapping("/medias-disciplinas")
    public List<Double> mediasPorDisciplina() {
        return alunoServico.calcularMediasPorDisciplina();
    }
}

