package com.books_service.books_service.service;

import com.books_service.books_service.model.Book;
import com.books_service.books_service.repository.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class BookService {

    private final BookRepository repo;

    public List<Book> getAllBooks(String adminId) {
        return repo.findAllByAdminId(adminId);
    }

    public List<Book> getAvailableBooks(String adminId) {
        return repo.findAllByAdminId(adminId).stream()
                .filter(Book::isAvailable)
                .toList();
    }

    public Optional<Book> getBookById(Long id, String adminId) {
        return repo.findByIdAndAdminId(id, adminId);
    }

    public Book addBook(Book book, String adminId) {
        Optional<Book> existing = repo.findByIsbnAndAdminId(book.getIsbn(), adminId);
        if (existing.isPresent()) {
            throw new RuntimeException("Book with ISBN " + book.getIsbn() + " already exists");
        }
        if (book.getStock() < 0) {
            throw new RuntimeException("Stock cannot be negative");
        }
        book.setAdminId(adminId);
        return repo.save(book);
    }

    public Book updateBook(Long id, Book updatedBook, String adminId) {
        return repo.findByIdAndAdminId(id, adminId)
                .map(book -> {
                    if (updatedBook.getStock() < 0) {
                        throw new RuntimeException("Stock cannot be negative");
                    }
                    book.setTitle(updatedBook.getTitle());
                    book.setAuthor(updatedBook.getAuthor());
                    book.setIsbn(updatedBook.getIsbn());
                    book.setStock(updatedBook.getStock());
                    book.setAdminId(adminId);
                    return repo.save(book);
                }).orElseThrow(() -> new RuntimeException("Book not found"));
    }

    public Book updateStock(Long id, int stock, String adminId) {
        if (stock < 0) {
            throw new RuntimeException("Stock cannot be negative");
        }
        return repo.findByIdAndAdminId(id, adminId)
                .map(book -> {
                    book.setStock(stock);
                    return repo.save(book);
                }).orElseThrow(() -> new RuntimeException("Book not found"));
    }

    public void deleteBook(Long id, String adminId) {
        repo.findByIdAndAdminId(id, adminId).ifPresent(repo::delete);
    }
}
