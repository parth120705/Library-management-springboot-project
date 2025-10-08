package com.borrow_record_service.borrow_record_service.exception;

import feign.FeignException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import java.nio.charset.StandardCharsets;
import java.util.Map;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(FeignException.class)
    public ResponseEntity<Map<String, Object>> handleFeign(FeignException ex) {
        int status = ex.status();
        String message = extractMessage(ex);
        if (message == null || message.isBlank()) message = ex.getMessage();
        if (message == null || message.isBlank()) message = "Upstream service error";
        return ResponseEntity.status(status > 0 ? status : HttpStatus.BAD_GATEWAY.value())
                .body(Map.of("error", message));
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, Object>> handleRuntime(RuntimeException ex) {
        String msg = ex.getMessage() != null ? ex.getMessage() : "Bad request";
        HttpStatus status = HttpStatus.BAD_REQUEST;
        String lower = msg.toLowerCase();
        if (lower.contains("not found")) status = HttpStatus.NOT_FOUND;
        else if (lower.contains("already exists")) status = HttpStatus.CONFLICT;
        return ResponseEntity.status(status).body(Map.of("error", msg));
    }

    private String extractMessage(FeignException ex) {
        try {
            byte[] content = ex.responseBody().orElse(null) != null ? ex.responseBody().get().array() : null;
            if (content == null || content.length == 0) return null;
            String body = new String(content, StandardCharsets.UTF_8);
            return body;
        } catch (Throwable t) {
            return null;
        }
    }
}
