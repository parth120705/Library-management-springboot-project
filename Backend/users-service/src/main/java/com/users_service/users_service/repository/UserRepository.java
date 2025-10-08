package com.users_service.users_service.repository;

import com.users_service.users_service.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email); 
    Optional<User> findByEmailAndAdminId(String email, String adminId);
    List<User> findAllByAdminId(String adminId);
    Optional<User> findByIdAndAdminId(Long id, String adminId);
}
