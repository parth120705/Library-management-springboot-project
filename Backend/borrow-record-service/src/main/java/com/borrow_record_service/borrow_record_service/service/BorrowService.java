package com.borrow_record_service.borrow_record_service.service;

import com.borrow_record_service.borrow_record_service.client.BooksClient;
import com.borrow_record_service.borrow_record_service.client.UsersClient;
import com.borrow_record_service.borrow_record_service.model.BorrowRecord;
import com.borrow_record_service.borrow_record_service.repository.BorrowRecordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class BorrowService {

    private final BorrowRecordRepository repo;
    private final UsersClient usersClient;
    private final BooksClient booksClient;

    public BorrowRecord borrow(String adminId, Long userId, Long bookId, int days) {

        ResponseEntity<Map<String, Object>> userResp = usersClient.getUserById(userId, adminId);
        if (!userResp.getStatusCode().is2xxSuccessful() || userResp.getBody() == null) {
            throw new RuntimeException("User not found");
        }

        ResponseEntity<Map<String, Object>> bookResp = booksClient.getBookById(bookId, adminId);
        if (!bookResp.getStatusCode().is2xxSuccessful() || bookResp.getBody() == null) {
            throw new RuntimeException("Book not found");
        }
        Map<String, Object> book = bookResp.getBody();
        int stock = ((Number) book.getOrDefault("stock", 0)).intValue();
        if (stock <= 0) {
            throw new RuntimeException("Book not in stock");
        }

        book.put("stock", stock - 1);
        booksClient.updateBook(bookId, book, adminId);

        // Create record
        BorrowRecord rec = new BorrowRecord();
        rec.setAdminId(adminId);
        rec.setUserId(userId);
        rec.setBookId(bookId);
        rec.setBorrowedAt(Instant.now());
        rec.setDueAt(Instant.now().plus(days, ChronoUnit.DAYS));
        rec.setStatus("BORROWED");
        return repo.save(rec);
    }

    public BorrowRecord returnBook(String adminId, String recordId) {
        BorrowRecord rec = repo.findById(recordId).orElseThrow(() -> new RuntimeException("Record not found"));
        if (rec.getAdminId() == null || !rec.getAdminId().equals(adminId)) {
            throw new RuntimeException("Record not found");
        }
        if ("RETURNED".equalsIgnoreCase(rec.getStatus())) {
            return rec;
        }


        ResponseEntity<Map<String, Object>> bookResp = booksClient.getBookById(rec.getBookId(), adminId);
        if (!bookResp.getStatusCode().is2xxSuccessful() || bookResp.getBody() == null) {
            throw new RuntimeException("Book not found while returning");
        }
        Map<String, Object> book = bookResp.getBody();
        int stock = ((Number) book.getOrDefault("stock", 0)).intValue();
        book.put("stock", stock + 1);
        booksClient.updateBook(rec.getBookId(), book, adminId);

        rec.setReturnedAt(Instant.now());
        rec.setStatus("RETURNED");
        return repo.save(rec);
    }

    public List<BorrowRecord> listAll(String adminId) {
        return repo.findByAdminId(adminId);
    }

    public List<BorrowRecord> listByUser(String adminId, Long userId) {
        return repo.findByAdminIdAndUserId(adminId, userId);
    }

    public List<BorrowRecord> listByBook(String adminId, Long bookId) {
        return repo.findByAdminIdAndBookId(adminId, bookId);
    }
}
