package com.norline.repository;

import com.norline.entity.Order;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {
  List<Order> findByUsernameOrderByIdDesc(String username);
  
}
