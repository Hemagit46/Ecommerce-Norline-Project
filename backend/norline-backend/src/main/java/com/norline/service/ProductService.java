package com.norline.service;

import com.norline.entity.Product;
import com.norline.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

  private final ProductRepository productRepository;

  public ProductService(ProductRepository productRepository) {
    this.productRepository = productRepository;
  }

  public List<Product> getAll() {
    return productRepository.findAll();
  }

  public Product getById(Long id) {
    return productRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Product not found"));
  }

  public Product create(Product product) {
    return productRepository.save(product);
  }

  public Product update(Long id, Product incoming) {
    Product existing = getById(id);

    existing.setName(incoming.getName());
    existing.setPrice(incoming.getPrice());
    existing.setStock(incoming.getStock());
    existing.setImage(incoming.getImage());

    return productRepository.save(existing);
  }

  public void delete(Long id) {
    if (!productRepository.existsById(id)) {
      throw new RuntimeException("Product not found");
    }
    productRepository.deleteById(id);
  }
}
