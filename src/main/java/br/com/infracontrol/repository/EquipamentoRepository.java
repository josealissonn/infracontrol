
package br.com.infracontrol.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.infracontrol.model.Equipamento;
import br.com.infracontrol.model.StatusEquipamento;

public interface EquipamentoRepository 
        extends JpaRepository<Equipamento, Long> {

    boolean existsByPatrimonioIgnoreCase(String patrimonio);

    boolean existsByCategoriaId(Long categoriaId);

    boolean existsBySetorId(Long setorId);

    List<Equipamento> findByNomeContainingIgnoreCase(String nome);

    List<Equipamento> findByStatus(StatusEquipamento status);

    long countByStatus(StatusEquipamento status);

}
