package com.borrow_record_service.borrow_record_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients(basePackages = "com.borrow_record_service.borrow_record_service.client")
public class BorrowRecordServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(BorrowRecordServiceApplication.class, args);
	}

}
