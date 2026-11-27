
package br.com.infracontrol.rest;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import br.com.infracontrol.model.Categoria;
import br.com.infracontrol.service.CategoriaService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/categorias")
public class CategoriaRestController {

    private final CategoriaService categoriaService;

    public CategoriaRestController(
            CategoriaService categoriaService) {

        this.categoriaService = categoriaService;
    }

    // Listar todas as categorias
    @GetMapping
    public ResponseEntity<List<Categoria>> listar() {

        return ResponseEntity.ok(
                categoriaService.listarTodos());
    }

    // Buscar categoria pelo ID
    @GetMapping("/{id}")
    public ResponseEntity<?> buscar(
            @PathVariable Long id) {

        try {
            return ResponseEntity.ok(
                    categoriaService.buscarPorId(id));

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(Map.of("erro", e.getMessage()));
        }
    }

    // Cadastrar categoria
    @PostMapping
    public ResponseEntity<?> cadastrar(
            @Valid @RequestBody Categoria categoria) {

        try {
            categoria.setId(null);

            Categoria salva =
                    categoriaService.salvar(categoria);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(salva);

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of("erro", e.getMessage()));
        }
    }

    // Atualizar categoria
    @PutMapping("/{id}")
    public ResponseEntity<?> atualizar(
            @PathVariable Long id,
            @Valid @RequestBody Categoria categoria) {

        try {
            categoriaService.buscarPorId(id);

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(Map.of("erro", e.getMessage()));
        }

        try {
            categoria.setId(id);

            return ResponseEntity.ok(
                    categoriaService.salvar(categoria));

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .badRequest()
                    .body(Map.of("erro", e.getMessage()));
        }
    }

    // Excluir categoria
    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(
            @PathVariable Long id) {

        try {
            categoriaService.buscarPorId(id);

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body(Map.of("erro", e.getMessage()));
        }

        try {
            categoriaService.excluir(id);

            return ResponseEntity.noContent().build();

        } catch (IllegalArgumentException e) {

            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(Map.of("erro", e.getMessage()));
        }
    }
}
