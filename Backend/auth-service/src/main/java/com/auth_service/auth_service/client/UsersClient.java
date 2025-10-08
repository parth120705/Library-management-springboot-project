package com.auth_service.auth_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@FeignClient(name = "users-service", url = "${users.service.url}")
public interface UsersClient {

    @GetMapping("/users")
    List<Map<String, Object>> getAllUsers(@RequestParam("adminId") String adminId);

    @GetMapping("/users/{id}")
    ResponseEntity<Map<String, Object>> getUserById(@PathVariable("id") Long id, @RequestParam("adminId") String adminId);

    @PostMapping("/users")
    ResponseEntity<Map<String, Object>> addUser(@RequestBody Map<String, Object> user, @RequestParam("adminId") String adminId);

    @PutMapping("/users/{id}")
    ResponseEntity<Map<String, Object>> updateUser(@PathVariable("id") Long id, @RequestBody Map<String, Object> user, @RequestParam("adminId") String adminId);

    @PatchMapping("/users/{id}/deactivate")
    ResponseEntity<Map<String, Object>> deactivateUser(@PathVariable("id") Long id, @RequestParam("adminId") String adminId);

    @DeleteMapping("/users/{id}")
    ResponseEntity<Void> deleteUser(@PathVariable("id") Long id, @RequestParam("adminId") String adminId);
}
