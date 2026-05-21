package org.cadastroalunos.escola.Service;

import org.cadastroalunos.escola.Entity.AlunoEntity;
import org.cadastroalunos.escola.Repository.EscolaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EscolaService {

    @Autowired
    private EscolaRepository repository;

    public List<AlunoEntity> listar() {
        return repository.findAll();
    }

    public AlunoEntity buscarPorId(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Aluno não encontrado"));
    }

    public AlunoEntity salvar(AlunoEntity aluno) {
        return repository.save(aluno);
    }

    public AlunoEntity editar(Long id, AlunoEntity aluno) {
        AlunoEntity alunoExiste = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Aluno não encontrado"));

        alunoExiste.setNome(aluno.getNome());
        alunoExiste.setNota1(aluno.getNota1());
        alunoExiste.setNota2(aluno.getNota2());

        return repository.save(alunoExiste);
    }

    public void excluir(Long id) {
        AlunoEntity alunoExiste = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Aluno não encontrado"));

        repository.delete(alunoExiste);
    }
}