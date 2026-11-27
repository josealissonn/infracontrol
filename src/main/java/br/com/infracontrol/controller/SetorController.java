
package br.com.infracontrol.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/setores")
public class SetorController {

    @GetMapping
    public String listar() {

        return "setores/lista";
    }

    @GetMapping("/novo")
    public String novo() {

        return "setores/formulario";
    }

    @GetMapping("/editar/{id}")
    public String editar(
            @PathVariable Long id,
            Model model) {

        model.addAttribute("setorId", id);

        return "setores/formulario";
    }
}
