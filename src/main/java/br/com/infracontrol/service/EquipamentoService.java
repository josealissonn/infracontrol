
package br.com.infracontrol.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.infracontrol.model.Equipamento;
import br.com.infracontrol.model.StatusEquipamento;
import br.com.infracontrol.repository.EquipamentoRepository;

@Service
public class EquipamentoService {

    private final EquipamentoRepository equipamentoRepository;
    private final CategoriaService categoriaService;
    private final SetorService setorService;

    public EquipamentoService(
            EquipamentoRepository equipamentoRepository,
            CategoriaService categoriaService,
            SetorService setorService) {

        this.equipamentoRepository = equipamentoRepository;
        this.categoriaService = categoriaService;
        this.setorService = setorService;
    }

    public List<Equipamento> listarTodos() {
        return equipamentoRepository.findAll();
    }

    public Equipamento buscarPorId(Long id) {
        return equipamentoRepository.findById(id)
                .orElseThrow(() ->
                    new IllegalArgumentException("Equipamento não encontrado"));
    }

    @Transactional
    public Equipamento salvar(Equipamento equipamento) {


if (equipamento.getFabricante() == null ||
        equipamento.getFabricante().isBlank()) {
    throw new IllegalArgumentException(
            "O fabricante é obrigatório");
}

if (equipamento.getModelo() == null ||
        equipamento.getModelo().isBlank()) {
    throw new IllegalArgumentException(
            "O modelo é obrigatório");
}

equipamento.setFabricante(
        equipamento.getFabricante().trim());

equipamento.setModelo(
        equipamento.getModelo().trim());

// Gerar automaticamente o nome do equipamento
equipamento.setNome(
        equipamento.getFabricante() + " " +
        equipamento.getModelo());

// Padronizar o endereço MAC
if (equipamento.getEnderecoMac() != null &&
        !equipamento.getEnderecoMac().isBlank()) {

    equipamento.setEnderecoMac(
            equipamento.getEnderecoMac()
                .trim()
                .replace("-", ":")
                .toUpperCase(java.util.Locale.ROOT));

} else {
    equipamento.setEnderecoMac(null);
}


        if (equipamento.getPatrimonio() == null ||
                equipamento.getPatrimonio().isBlank()) {
            throw new IllegalArgumentException(
                    "O patrimônio é obrigatório");
        }

        equipamento.setPatrimonio(
                equipamento.getPatrimonio().trim());

        boolean patrimonioAlterado = equipamento.getId() == null ||
                !buscarPorId(equipamento.getId()).getPatrimonio()
                    .equalsIgnoreCase(equipamento.getPatrimonio());

        if (patrimonioAlterado &&
                equipamentoRepository.existsByPatrimonioIgnoreCase(
                        equipamento.getPatrimonio())) {

            throw new IllegalArgumentException(
                    "Já existe um equipamento com esse patrimônio");
        }

        if (equipamento.getCategoria() == null ||
                equipamento.getCategoria().getId() == null) {
            throw new IllegalArgumentException(
                    "Selecione uma categoria");
        }

        if (equipamento.getSetor() == null ||
                equipamento.getSetor().getId() == null) {
            throw new IllegalArgumentException(
                    "Selecione um setor");
        }

        if (equipamento.getStatus() == null) {
            throw new IllegalArgumentException(
                    "Selecione um status");
        }

        equipamento.setCategoria(
                categoriaService.buscarPorId(
                        equipamento.getCategoria().getId()));

        equipamento.setSetor(
                setorService.buscarPorId(
                        equipamento.getSetor().getId()));

        return equipamentoRepository.save(equipamento);
    }

    @Transactional
    public void excluir(Long id) {
        buscarPorId(id);
        equipamentoRepository.deleteById(id);
    }

    public List<Equipamento> pesquisarPorNome(String nome) {
        return equipamentoRepository
                .findByNomeContainingIgnoreCase(nome);
    }

    public List<Equipamento> filtrarPorStatus(
            StatusEquipamento status) {

        return equipamentoRepository.findByStatus(status);
    }

    public long contarTotal() {
        return equipamentoRepository.count();
    }

    public long contarPorStatus(StatusEquipamento status) {
        return equipamentoRepository.countByStatus(status);
    }
}
