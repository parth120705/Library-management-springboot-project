package com.borrow_record_service.borrow_record_service.controller;

import com.borrow_record_service.borrow_record_service.model.BorrowRecord;
import com.borrow_record_service.borrow_record_service.service.BorrowService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/borrows")
@RequiredArgsConstructor
public class BorrowController {

    private final BorrowService service;

    @PostMapping
    public ResponseEntity<?> borrow(@RequestBody BorrowRequest request, @RequestParam String adminId) {
        try {
            BorrowRecord rec = service.borrow(adminId, request.getUserId(), request.getBookId(), request.getDays());
            return ResponseEntity.ok(rec);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<?> returnBook(@PathVariable("id") String recordId, @RequestParam String adminId) {
        try {
            BorrowRecord rec = service.returnBook(adminId, recordId);
            return ResponseEntity.ok(rec);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping
    public List<BorrowRecord> listAll(@RequestParam String adminId) {
        return service.listAll(adminId);
    }

    @GetMapping("/user/{userId}")
    public List<BorrowRecord> listByUser(@PathVariable Long userId, @RequestParam String adminId) {
        return service.listByUser(adminId, userId);
    }

    @GetMapping("/book/{bookId}")
    public List<BorrowRecord> listByBook(@PathVariable Long bookId, @RequestParam String adminId) {
        return service.listByBook(adminId, bookId);
    }

    @Data
    public static class BorrowRequest {
        private Long userId;
        private Long bookId;
        private int days = 14;
    }
}
