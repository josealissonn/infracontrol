
package br.com.infracontrol.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/categorias")
public class CategoriaController {

    @GetMapping
    public String listar() {

        return "categorias/lista";
    }

    @GetMapping("/novo")
    public String novo() {

        return "categorias/formulario";
    }

    @GetMapping("/editar/{id}")
    public String editar(
            @PathVariable Long id,
            Model model) {

        model.addAttribute("categoriaId", id);

        return "categorias/formulario";
    }
}
