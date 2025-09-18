package com.ecommerce.product;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/products")
public class ProductController {

    private List<Product> products = new ArrayList<>(
        Arrays.asList(new Product(1, "Laptop", 1200), new Product(2, "Phone", 800))
    );

    @GetMapping
    public List<Product> getAll() {
        return products;
    }
}
