package org.cadastroalunos.escola.Repository;

import org.cadastroalunos.escola.Entity.AlunoEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EscolaRepository extends JpaRepository<AlunoEntity, Long> {

}