package com.auth_service.auth_service.controller;

import com.auth_service.auth_service.client.BooksClient;
import com.auth_service.auth_service.client.UsersClient;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminManagementController {

    private final UsersClient usersClient;
    private final BooksClient booksClient;


    @GetMapping("/users")
    public List<Map<String, Object>> listUsers(@RequestParam String adminId) {
        return usersClient.getAllUsers(adminId);
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<Map<String, Object>> getUser(@PathVariable Long id, @RequestParam String adminId) {
        return usersClient.getUserById(id, adminId);
    }

    @PostMapping("/users")
    public ResponseEntity<Map<String, Object>> createUser(@RequestBody Map<String, Object> user, @RequestParam String adminId) {

        user.put("adminId", adminId);
        return usersClient.addUser(user, adminId);
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<Map<String, Object>> updateUser(@PathVariable Long id, @RequestBody Map<String, Object> user, @RequestParam String adminId) {
        user.put("adminId", adminId);
        return usersClient.updateUser(id, user, adminId);
    }

    @PatchMapping("/users/{id}/deactivate")
    public ResponseEntity<Map<String, Object>> deactivateUser(@PathVariable Long id, @RequestParam String adminId) {

        ResponseEntity<Map<String, Object>> existing = usersClient.getUserById(id, adminId);
        if (!existing.getStatusCode().is2xxSuccessful() || existing.getBody() == null) {
            return ResponseEntity.status(404).body(Map.of("error", "User not found"));
        }
        Map<String, Object> payload = existing.getBody();
        payload.put("active", false);
        payload.put("adminId", adminId);
        return usersClient.updateUser(id, payload, adminId);
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id, @RequestParam String adminId) {
        return usersClient.deleteUser(id, adminId);
    }


    @GetMapping("/books")
    public List<Map<String, Object>> listBooks(@RequestParam String adminId) {
        return booksClient.getAllBooks(adminId);
    }

    @GetMapping("/books/{id}")
    public ResponseEntity<Map<String, Object>> getBook(@PathVariable Long id, @RequestParam String adminId) {
        return booksClient.getBookById(id, adminId);
    }

    @PostMapping("/books")
    public ResponseEntity<Map<String, Object>> createBook(@RequestBody Map<String, Object> book, @RequestParam String adminId) {
        book.put("adminId", adminId);
        return booksClient.addBook(book, adminId);
    }

    @PutMapping("/books/{id}")
    public ResponseEntity<Map<String, Object>> updateBook(@PathVariable Long id, @RequestBody Map<String, Object> book, @RequestParam String adminId) {
        book.put("adminId", adminId);
        return booksClient.updateBook(id, book, adminId);
    }

    @PatchMapping("/books/{id}/stock")
    public ResponseEntity<Map<String, Object>> updateBookStock(@PathVariable Long id, @RequestParam int stock, @RequestParam String adminId) {

        ResponseEntity<Map<String, Object>> existing = booksClient.getBookById(id, adminId);
        if (!existing.getStatusCode().is2xxSuccessful() || existing.getBody() == null) {
            return ResponseEntity.status(404).body(Map.of("error", "Book not found"));
        }
        Map<String, Object> payload = existing.getBody();
        payload.put("stock", stock);
        payload.put("adminId", adminId);
        return booksClient.updateBook(id, payload, adminId);
    }

    @DeleteMapping("/books/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id, @RequestParam String adminId) {
        return booksClient.deleteBook(id, adminId);
    }
}
