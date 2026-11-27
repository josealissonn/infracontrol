
package br.com.infracontrol.rest;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import br.com.infracontrol.model.StatusEquipamento;
import br.com.infracontrol.service.EquipamentoService;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardRestController {

    private final EquipamentoService equipamentoService;

    public DashboardRestController(
            EquipamentoService equipamentoService) {

        this.equipamentoService = equipamentoService;
    }

    @GetMapping
    public ResponseEntity<Map<String, Long>> indicadores() {

        Map<String, Long> dados = Map.of(
            "total",
            equipamentoService.contarTotal(),

            "emOperacao",
            equipamentoService.contarPorStatus(
                    StatusEquipamento.EM_OPERACAO),

            "emManutencao",
            equipamentoService.contarPorStatus(
                    StatusEquipamento.EM_MANUTENCAO),

            "emEstoque",
            equipamentoService.contarPorStatus(
                    StatusEquipamento.EM_ESTOQUE),

            "desativados",
            equipamentoService.contarPorStatus(
                    StatusEquipamento.DESATIVADO)
        );

        return ResponseEntity.ok(dados);
    }
}
