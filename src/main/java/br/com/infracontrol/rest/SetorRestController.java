
package br.com.infracontrol.rest;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import br.com.infracontrol.model.Setor;
import br.com.infracontrol.service.SetorService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/setores")
public class SetorRestController {

    private final SetorService setorService;

    public SetorRestController(SetorService setorService) {
        this.setorService = setorService;
    }

    // Listar todos os setores
    @GetMapping
    public ResponseEntity<List<Setor>> listar() {

        return ResponseEntity.ok(
                setorService.listarTodos());
    }

    // Buscar setor pelo ID
    @GetMapping("/{id}")
    public ResponseEntity<?> buscar(
            @PathVariable Long id) {

        try {
            return ResponseEntity.ok(
                    setorService.buscarPorId(id));

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(Map.of("erro", e.getMessage()));
        }
    }

    // Cadastrar setor
    @PostMapping
    public ResponseEntity<?> cadastrar(
            @Valid @RequestBody Setor setor) {

        try {
            setor.setId(null);

            Setor salvo = setorService.salvar(setor);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(salvo);

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of("erro", e.getMessage()));
        }
    }

    // Atualizar setor
    @PutMapping("/{id}")
    public ResponseEntity<?> atualizar(
            @PathVariable Long id,
            @Valid @RequestBody Setor setor) {

        try {
            setorService.buscarPorId(id);

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(Map.of("erro", e.getMessage()));
        }

        try {
            setor.setId(id);

            return ResponseEntity.ok(
                    setorService.salvar(setor));

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of("erro", e.getMessage()));
        }
    }

    // Excluir setor
    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(
            @PathVariable Long id) {

        try {
            setorService.buscarPorId(id);

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(Map.of("erro", e.getMessage()));
        }

        try {
            setorService.excluir(id);

            return ResponseEntity.noContent().build();

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(Map.of("erro", e.getMessage()));
        }
    }
}
