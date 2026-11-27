
package br.com.infracontrol.rest;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import br.com.infracontrol.model.Equipamento;
import br.com.infracontrol.model.StatusEquipamento;
import br.com.infracontrol.service.EquipamentoService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/equipamentos")
public class EquipamentoRestController {

    private final EquipamentoService equipamentoService;

    public EquipamentoRestController(
            EquipamentoService equipamentoService) {

        this.equipamentoService = equipamentoService;
    }

    // Listar e filtrar equipamentos
    @GetMapping
    public ResponseEntity<List<Equipamento>> listar(
            @RequestParam(required = false) String nome,
            @RequestParam(required = false) StatusEquipamento status) {

        List<Equipamento> equipamentos;

        if (nome != null && !nome.isBlank()) {

            equipamentos =
                    equipamentoService.pesquisarPorNome(nome);

            if (status != null) {

                equipamentos = equipamentos.stream()
                        .filter(e -> e.getStatus() == status)
                        .toList();
            }

        } else if (status != null) {

            equipamentos =
                    equipamentoService.filtrarPorStatus(status);

        } else {

            equipamentos =
                    equipamentoService.listarTodos();
        }

        return ResponseEntity.ok(equipamentos);
    }

    // Buscar equipamento pelo ID
    @GetMapping("/{id}")
    public ResponseEntity<?> buscar(
            @PathVariable Long id) {

        try {

            return ResponseEntity.ok(
                    equipamentoService.buscarPorId(id));

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(Map.of("erro", e.getMessage()));
        }
    }

    // Cadastrar equipamento
    @PostMapping
    public ResponseEntity<?> cadastrar(
            @Valid @RequestBody Equipamento equipamento) {

        try {

            equipamento.setId(null);

            Equipamento salvo =
                    equipamentoService.salvar(equipamento);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(salvo);

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of("erro", e.getMessage()));
        }
    }

    // Atualizar equipamento
    @PutMapping("/{id}")
    public ResponseEntity<?> atualizar(
            @PathVariable Long id,
            @Valid @RequestBody Equipamento equipamento) {

        try {

            equipamentoService.buscarPorId(id);

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(Map.of("erro", e.getMessage()));
        }

        try {

            equipamento.setId(id);

            return ResponseEntity.ok(
                    equipamentoService.salvar(equipamento));

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of("erro", e.getMessage()));
        }
    }

    // Excluir equipamento
    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(
            @PathVariable Long id) {

        try {

            equipamentoService.buscarPorId(id);

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(Map.of("erro", e.getMessage()));
        }

        try {

            equipamentoService.excluir(id);

            return ResponseEntity.noContent().build();

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(Map.of("erro", e.getMessage()));
        }
    }
}
