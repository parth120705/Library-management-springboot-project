package com.borrow_record_service.borrow_record_service.repository;

import com.borrow_record_service.borrow_record_service.model.BorrowRecord;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface BorrowRecordRepository extends MongoRepository<BorrowRecord, String> {
    List<BorrowRecord> findByAdminId(String adminId);
    List<BorrowRecord> findByAdminIdAndUserId(String adminId, Long userId);
    List<BorrowRecord> findByAdminIdAndBookId(String adminId, Long bookId);
}
