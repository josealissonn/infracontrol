
package br.com.infracontrol.rest;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.dao.DataIntegrityViolationException;

@RestControllerAdvice(basePackages = "br.com.infracontrol.rest")
public class ApiExceptionHandler {

    // Erros de validação dos campos
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> tratarValidacao(
            MethodArgumentNotValidException ex) {

        Map<String, String> campos = new LinkedHashMap<>();

        ex.getBindingResult().getFieldErrors().forEach(erro -> {

            campos.put(
                erro.getField(),
                erro.getDefaultMessage()
            );
        });

        Map<String, Object> resposta = new LinkedHashMap<>();

        resposta.put("status", 400);
        resposta.put("erro", "Verifique os campos informados: "
                + String.join("; ", campos.values()));
        resposta.put("campos", campos);

        return ResponseEntity.badRequest().body(resposta);
    }

    // JSON inválido ou valores incompatíveis
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<Map<String, Object>> tratarJsonInvalido(
            HttpMessageNotReadableException ex) {

        return criarResposta(
            HttpStatus.BAD_REQUEST,
            "Os dados enviados possuem formato ou valores inválidos."
        );
    }

    // Parâmetros inválidos
    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<Map<String, Object>> tratarParametroInvalido(
            MethodArgumentTypeMismatchException ex) {

        return criarResposta(
            HttpStatus.BAD_REQUEST,
            "Valor inválido para o parâmetro: " + ex.getName()
        );
    }

    // Violações de integridade do banco de dados
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, Object>> tratarIntegridade(
            DataIntegrityViolationException ex) {

        return criarResposta(
            HttpStatus.CONFLICT,
            "A operação não pôde ser realizada devido a uma restrição dos dados."
        );
    }

    // Erros de negócio não tratados pelos controllers
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, Object>> tratarRegraNegocio(
            IllegalArgumentException ex) {

        return criarResposta(
            HttpStatus.BAD_REQUEST,
            ex.getMessage()
        );
    }

    // Estrutura padronizada da resposta
    private ResponseEntity<Map<String, Object>> criarResposta(
            HttpStatus status,
            String mensagem) {

        Map<String, Object> resposta = new LinkedHashMap<>();

        resposta.put("status", status.value());
        resposta.put("erro", mensagem);

        return ResponseEntity.status(status).body(resposta);
    }
}
