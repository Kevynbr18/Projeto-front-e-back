package org.cadastroalunos.escola.Controller;

import org.cadastroalunos.escola.Entity.AlunoEntity;
import org.cadastroalunos.escola.Service.EscolaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/alunos")
@CrossOrigin("*")
public class EscolaController {

    @Autowired
    private EscolaService service;

    @GetMapping
    public List<AlunoEntity> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public AlunoEntity buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    public AlunoEntity cadastrar(@RequestBody AlunoEntity aluno) {
        return service.salvar(aluno);
    }

    @PutMapping("/{id}")
    public AlunoEntity editar(@PathVariable Long id, @RequestBody AlunoEntity aluno) {
        return service.editar(id, aluno);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        service.excluir(id);
        return ResponseEntity.noContent().build();
    }
}