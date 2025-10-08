package com.borrow_record_service.borrow_record_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.Map;

@FeignClient(name = "users-service", url = "${users.service.url}")
public interface UsersClient {

    @GetMapping("/users/{id}")
    ResponseEntity<Map<String, Object>> getUserById(@PathVariable("id") Long id, @RequestParam("adminId") String adminId);
}
