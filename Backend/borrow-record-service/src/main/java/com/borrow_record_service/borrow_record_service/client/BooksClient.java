package com.borrow_record_service.borrow_record_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@FeignClient(name = "books-service", url = "${books.service.url}")
public interface BooksClient {

    @GetMapping("/books/{id}")
    ResponseEntity<Map<String, Object>> getBookById(@PathVariable("id") Long id, @RequestParam("adminId") String adminId);

    @PutMapping("/books/{id}")
    ResponseEntity<Map<String, Object>> updateBook(@PathVariable("id") Long id, @RequestBody Map<String, Object> book, @RequestParam("adminId") String adminId);
}
