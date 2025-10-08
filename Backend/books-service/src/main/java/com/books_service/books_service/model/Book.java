package com.books_service.books_service.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "books")
@Data                  
@NoArgsConstructor     
@AllArgsConstructor    
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "admin_id")
    private String adminId;

    private String title;
    private String author;
    private String isbn;

    private int stock; 

    public boolean isAvailable() {
        return stock > 0;
    }
}
