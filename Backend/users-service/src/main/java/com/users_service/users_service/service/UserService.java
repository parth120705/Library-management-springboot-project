package com.users_service.users_service.service;

import com.users_service.users_service.model.User;
import com.users_service.users_service.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    // get all users for an admin
    public List<User> getAllUsers(String adminId) {
        return repo.findAllByAdminId(adminId);
    }

    // get user by id
    public Optional<User> getUserById(Long id, String adminId) {
        return repo.findByIdAndAdminId(id, adminId);
    }

    // add new user
    public User addUser(User user, String adminId) {
        repo.findByEmailAndAdminId(user.getEmail(), adminId).ifPresent(u -> {
            throw new RuntimeException("User with email " + user.getEmail() + " already exists");
        });
        user.setAdminId(adminId);
        return repo.save(user);
    }

    // update user
    public User updateUser(Long id, User updatedUser, String adminId) {
        return repo.findByIdAndAdminId(id, adminId)
                .map(user -> {
                    user.setName(updatedUser.getName());
                    user.setEmail(updatedUser.getEmail());
                    user.setPhoneNumber(updatedUser.getPhoneNumber());
                    user.setAddress(updatedUser.getAddress());
                    user.setActive(updatedUser.isActive());
                    user.setAdminId(adminId);
                    return repo.save(user);
                }).orElseThrow(() -> new RuntimeException("User not found"));
    }

    // deactivate user (partial update)
    public User deactivateUser(Long id, String adminId) {
        return repo.findByIdAndAdminId(id, adminId)
                .map(user -> {
                    user.setActive(false);
                    return repo.save(user);
                }).orElseThrow(() -> new RuntimeException("User not found"));
    }

    // delete user
    public void deleteUser(Long id, String adminId) {
        repo.findByIdAndAdminId(id, adminId).ifPresent(repo::delete);
    }
}
