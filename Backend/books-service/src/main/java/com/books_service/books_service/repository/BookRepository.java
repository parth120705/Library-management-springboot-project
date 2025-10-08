package com.books_service.books_service.repository;

import com.books_service.books_service.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BookRepository extends JpaRepository<Book, Long> {
    Optional<Book> findByIsbn(String isbn); 
    Optional<Book> findByIsbnAndAdminId(String isbn, String adminId);  
    List<Book> findAllByAdminId(String adminId);
    Optional<Book> findByIdAndAdminId(Long id, String adminId);
}
