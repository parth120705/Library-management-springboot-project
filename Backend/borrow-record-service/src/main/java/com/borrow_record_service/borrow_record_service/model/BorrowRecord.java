package com.borrow_record_service.borrow_record_service.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Data
@NoArgsConstructor
@Document(collection = "borrow_records")
public class BorrowRecord {
    @Id
    private String id;

    private String adminId;

    private Long userId;
    private Long bookId;

    private Instant borrowedAt;
    private Instant dueAt;
    private Instant returnedAt;

    private String status;
}
