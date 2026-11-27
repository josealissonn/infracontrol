
package br.com.infracontrol.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/equipamentos")
public class EquipamentoController {

    @GetMapping
    public String listar() {

        return "equipamentos/lista";
    }

    @GetMapping("/novo")
    public String novo() {

        return "equipamentos/formulario";
    }

    @GetMapping("/editar/{id}")
    public String editar(
            @PathVariable Long id,
            Model model) {

        model.addAttribute("equipamentoId", id);

        return "equipamentos/formulario";
    }
}
