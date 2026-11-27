
package br.com.infracontrol.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.infracontrol.model.Categoria;
import br.com.infracontrol.repository.CategoriaRepository;
import br.com.infracontrol.repository.EquipamentoRepository;

@Service
public class CategoriaService {

    private final CategoriaRepository categoriaRepository;
    private final EquipamentoRepository equipamentoRepository;

    public CategoriaService(
            CategoriaRepository categoriaRepository,
            EquipamentoRepository equipamentoRepository) {

        this.categoriaRepository = categoriaRepository;
        this.equipamentoRepository = equipamentoRepository;
    }

    public List<Categoria> listarTodos() {
        return categoriaRepository.findAll();
    }

    public Categoria buscarPorId(Long id) {
        return categoriaRepository.findById(id)
                .orElseThrow(() ->
                    new IllegalArgumentException("Categoria não encontrada"));
    }

    @Transactional
    public Categoria salvar(Categoria categoria) {

        if (categoria.getNome() == null ||
                categoria.getNome().isBlank()) {
            throw new IllegalArgumentException(
                    "O nome da categoria é obrigatório");
        }

        categoria.setNome(categoria.getNome().trim());

        boolean nomeAlterado = categoria.getId() == null ||
                !buscarPorId(categoria.getId()).getNome()
                    .equalsIgnoreCase(categoria.getNome());

        if (nomeAlterado &&
                categoriaRepository.existsByNomeIgnoreCase(categoria.getNome())) {

            throw new IllegalArgumentException(
                    "Já existe uma categoria com esse nome");
        }

        return categoriaRepository.save(categoria);
    }

    @Transactional
    public void excluir(Long id) {

        buscarPorId(id);

        if (equipamentoRepository.existsByCategoriaId(id)) {
            throw new IllegalArgumentException(
                    "Não é possível excluir uma categoria com equipamentos vinculados");
        }

        categoriaRepository.deleteById(id);
    }
}
