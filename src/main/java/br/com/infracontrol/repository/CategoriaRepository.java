
package br.com.infracontrol.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import br.com.infracontrol.model.Categoria;

public interface CategoriaRepository 
        extends JpaRepository<Categoria, Long> {

    boolean existsByNomeIgnoreCase(String nome);

}
