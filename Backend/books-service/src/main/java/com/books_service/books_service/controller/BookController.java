package com.books_service.books_service.controller;

import com.books_service.books_service.model.Book;
import com.books_service.books_service.service.BookService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/books")
@RequiredArgsConstructor  
public class BookController {

    private final BookService service;

    @GetMapping
    public List<Book> getAllBooks(@RequestParam String adminId) {
        return service.getAllBooks(adminId);
    }

    @GetMapping("/available")
    public List<Book> getAvailableBooks(@RequestParam String adminId) {
        return service.getAvailableBooks(adminId);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Book> getBookById(@PathVariable Long id, @RequestParam String adminId) {
        return service.getBookById(id, adminId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> addBook(@RequestBody Book book, @RequestParam String adminId) {
        try {
            Book saved = service.addBook(book, adminId);
            return ResponseEntity.ok(saved);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateBook(@PathVariable Long id, @RequestBody Book book, @RequestParam String adminId) {
        try {
            Book updated = service.updateBook(id, book, adminId);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PatchMapping("/{id}/stock")
    public ResponseEntity<?> updateStock(@PathVariable Long id, @RequestParam int stock, @RequestParam String adminId) {
        try {
            Book updated = service.updateStock(id, stock, adminId);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // delete book
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id, @RequestParam String adminId) {
        service.deleteBook(id, adminId);
        return ResponseEntity.noContent().build();
    }
}
