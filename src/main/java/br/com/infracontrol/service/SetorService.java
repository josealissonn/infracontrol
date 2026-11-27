
package br.com.infracontrol.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.infracontrol.model.Setor;
import br.com.infracontrol.repository.SetorRepository;
import br.com.infracontrol.repository.EquipamentoRepository;

@Service
public class SetorService {

    private final SetorRepository setorRepository;
    private final EquipamentoRepository equipamentoRepository;

    public SetorService(
            SetorRepository setorRepository,
            EquipamentoRepository equipamentoRepository) {

        this.setorRepository = setorRepository;
        this.equipamentoRepository = equipamentoRepository;
    }

    public List<Setor> listarTodos() {
        return setorRepository.findAll();
    }

    public Setor buscarPorId(Long id) {
        return setorRepository.findById(id)
                .orElseThrow(() ->
                    new IllegalArgumentException("Setor não encontrado"));
    }

    @Transactional
    public Setor salvar(Setor setor) {

        if (setor.getNome() == null ||
                setor.getNome().isBlank()) {
            throw new IllegalArgumentException(
                    "O nome do setor é obrigatório");
        }

        setor.setNome(setor.getNome().trim());

        boolean nomeAlterado = setor.getId() == null ||
                !buscarPorId(setor.getId()).getNome()
                    .equalsIgnoreCase(setor.getNome());

        if (nomeAlterado &&
                setorRepository.existsByNomeIgnoreCase(setor.getNome())) {

            throw new IllegalArgumentException(
                    "Já existe um setor com esse nome");
        }

        return setorRepository.save(setor);
    }

    @Transactional
    public void excluir(Long id) {

        buscarPorId(id);

        if (equipamentoRepository.existsBySetorId(id)) {
            throw new IllegalArgumentException(
                    "Não é possível excluir um setor com equipamentos vinculados");
        }

        setorRepository.deleteById(id);
    }
}
