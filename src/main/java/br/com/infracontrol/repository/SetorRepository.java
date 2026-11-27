
package br.com.infracontrol.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import br.com.infracontrol.model.Setor;

public interface SetorRepository 
        extends JpaRepository<Setor, Long> {

    boolean existsByNomeIgnoreCase(String nome);

}
