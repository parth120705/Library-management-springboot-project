package com.auth_service.auth_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@FeignClient(name = "books-service", url = "${books.service.url}")
public interface BooksClient {

    @GetMapping("/books")
    List<Map<String, Object>> getAllBooks(@RequestParam("adminId") String adminId);

    @GetMapping("/books/{id}")
    ResponseEntity<Map<String, Object>> getBookById(@PathVariable("id") Long id, @RequestParam("adminId") String adminId);

    @PostMapping("/books")
    ResponseEntity<Map<String, Object>> addBook(@RequestBody Map<String, Object> book, @RequestParam("adminId") String adminId);

    @PutMapping("/books/{id}")
    ResponseEntity<Map<String, Object>> updateBook(@PathVariable("id") Long id, @RequestBody Map<String, Object> book, @RequestParam("adminId") String adminId);

    @PatchMapping("/books/{id}/stock")
    ResponseEntity<Map<String, Object>> updateStock(@PathVariable("id") Long id, @RequestParam("stock") int stock, @RequestParam("adminId") String adminId);

    @DeleteMapping("/books/{id}")
    ResponseEntity<Void> deleteBook(@PathVariable("id") Long id, @RequestParam("adminId") String adminId);
}
